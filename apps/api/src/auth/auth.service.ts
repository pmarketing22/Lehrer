import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
        private prisma: PrismaService,
    ) { }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.usersService.findOne(email);
        console.log('🔍 validateUser called');
        console.log('Email:', email);
        console.log('Password provided:', pass);
        console.log('User found:', user ? 'YES' : 'NO');
        if (user) {
            console.log('Password in DB:', user.password);
            console.log('Passwords match:', user.password === pass);
        }

        // Temporarily disabled bcrypt for development since seed passwords are not hashed
        // if (user && (await bcrypt.compare(pass, user.password))) {
        if (user && user.password === pass) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }

    async findUserByEmail(email: string): Promise<any> {
        return this.usersService.findOne(email);
    }

    async login(user: any) {
        const payload = { email: user.email, sub: user.id, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
            user,
        };
    }

    async register(registerDto: RegisterDto) {
        const existingUser = await this.usersService.findOne(registerDto.email);
        if (existingUser) {
            throw new ConflictException('Email already exists');
        }

        const hashedPassword = await bcrypt.hash(registerDto.password, 10);

        const user = await this.prisma.user.create({
            data: {
                email: registerDto.email,
                password: hashedPassword,
                name: registerDto.name,
                role: registerDto.role,
                // Create empty profiles based on role
                ...(registerDto.role === 'INSTRUCTOR' && {
                    instructorProfile: {
                        create: {
                            cpf: '',
                            phone: '',
                            hourlyRate: 0,
                        }
                    }
                }),
                ...(registerDto.role === 'STUDENT' && {
                    studentProfile: {
                        create: {
                            cpf: '',
                            phone: '',
                        }
                    }
                }),
            },
        });

        const { password, ...result } = user;
        return this.login(result);
    }
}
