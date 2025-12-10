import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { passportJwtSecret } from 'jwks-rsa';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKeyProvider: passportJwtSecret({
                cache: true,
                rateLimit: true,
                jwksRequestsPerMinute: 5,
                jwksUri: `${process.env.AUTH0_DOMAIN || 'https://YOUR_AUTH0_DOMAIN'}/.well-known/jwks.json`,
            }),
            audience: process.env.AUTH0_AUDIENCE || 'YOUR_AUTH0_AUDIENCE',
            issuer: process.env.AUTH0_DOMAIN || 'https://YOUR_AUTH0_DOMAIN/',
            algorithms: ['RS256'],
        });
    }

    async validate(payload: any) {
        return {
            userId: payload.sub,
            email: payload.email,
            role: payload['https://lehrer.com/role'] || 'STUDENT' // Custom claim
        };
    }
}
