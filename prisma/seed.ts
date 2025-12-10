import { PrismaClient, UserRole, VehicleType, DocumentType, DocumentStatus, LessonStatus, PaymentMethod, TransactionStatus, InstructorProfile, StudentProfile } from '@prisma/client';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting seed...');

    // Clean up
    await prisma.transaction.deleteMany();
    await prisma.review.deleteMany();
    await prisma.lesson.deleteMany();
    await prisma.availabilitySlot.deleteMany();
    await prisma.serviceArea.deleteMany();
    await prisma.document.deleteMany();
    await prisma.instructorProfile.deleteMany();
    await prisma.studentProfile.deleteMany();
    await prisma.user.deleteMany();

    // Create Admin
    await prisma.user.create({
        data: {
            email: 'admin@lehrer.com',
            password: 'password123', // In real app, hash this
            name: 'Admin User',
            role: UserRole.ADMIN,
        },
    });

    // Create Instructors
    const instructors: InstructorProfile[] = [];
    const ufs = ['SP', 'RJ', 'MG'];

    for (let i = 0; i < 15; i++) {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const email = faker.internet.email({ firstName, lastName });
        const uf = faker.helpers.arrayElement(ufs);

        const user = await prisma.user.create({
            data: {
                email,
                password: 'password123',
                name: `${firstName} ${lastName}`,
                role: UserRole.INSTRUCTOR,
                instructorProfile: {
                    create: {
                        cpf: faker.string.numeric(11),
                        phone: faker.phone.number(),
                        bio: faker.lorem.paragraph(),
                        avatarUrl: faker.image.avatar(),
                        rating: faker.number.float({ min: 3.5, max: 5.0, precision: 0.1 }),
                        reviewCount: faker.number.int({ min: 0, max: 50 }),
                        verified: true,
                        vehicleType: faker.helpers.arrayElements([VehicleType.A, VehicleType.B], faker.number.int({ min: 1, max: 2 })),
                        vehicleOwn: faker.datatype.boolean(),
                        hourlyRate: faker.number.int({ min: 50, max: 120 }),
                        serviceAreas: {
                            create: {
                                uf,
                                city: faker.location.city(),
                                neighborhood: faker.location.street(),
                                radiusKm: faker.number.int({ min: 5, max: 20 }),
                            }
                        },
                        availability: {
                            createMany: {
                                data: [
                                    { dayOfWeek: 1, startTime: '08:00', endTime: '18:00' },
                                    { dayOfWeek: 2, startTime: '08:00', endTime: '18:00' },
                                    { dayOfWeek: 3, startTime: '08:00', endTime: '18:00' },
                                    { dayOfWeek: 4, startTime: '08:00', endTime: '18:00' },
                                    { dayOfWeek: 5, startTime: '08:00', endTime: '18:00' },
                                    { dayOfWeek: 6, startTime: '08:00', endTime: '12:00' },
                                ]
                            }
                        },
                        documents: {
                            create: [
                                { type: DocumentType.CNH, url: 'https://example.com/cnh.pdf', status: DocumentStatus.APPROVED },
                                { type: DocumentType.CRLV, url: 'https://example.com/crlv.pdf', status: DocumentStatus.APPROVED },
                            ]
                        }
                    }
                }
            },
            include: {
                instructorProfile: true
            }
        });
        if (user.instructorProfile) {
            instructors.push(user.instructorProfile);
        }
    }

    // Create Students
    const students: StudentProfile[] = [];
    for (let i = 0; i < 20; i++) {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const email = faker.internet.email({ firstName, lastName });

        const user = await prisma.user.create({
            data: {
                email,
                password: 'password123',
                name: `${firstName} ${lastName}`,
                role: UserRole.STUDENT,
                studentProfile: {
                    create: {
                        cpf: faker.string.numeric(11),
                        phone: faker.phone.number(),
                        avatarUrl: faker.image.avatar(),
                    }
                }
            },
            include: {
                studentProfile: true
            }
        });
        if (user.studentProfile) {
            students.push(user.studentProfile);
        }
    }

    // Create Lessons
    for (let i = 0; i < 50; i++) {
        const student = faker.helpers.arrayElement(students);
        const instructor = faker.helpers.arrayElement(instructors);
        const status = faker.helpers.arrayElement(Object.values(LessonStatus));
        const price = instructor.hourlyRate;

        const lesson = await prisma.lesson.create({
            data: {
                studentId: student.id,
                instructorId: instructor.id,
                status,
                scheduledAt: faker.date.future(),
                durationMinutes: 50,
                price,
                category: faker.helpers.arrayElement(instructor.vehicleType),
                location: 'Rua das Flores, 123',
            }
        });

        // Create Transaction if PAID or DONE
        if (status === LessonStatus.PAID || status === LessonStatus.DONE) {
            await prisma.transaction.create({
                data: {
                    lessonId: lesson.id,
                    amount: price,
                    platformFee: price * 0.15,
                    instructorAmount: price * 0.85,
                    method: PaymentMethod.PIX,
                    status: TransactionStatus.COMPLETED,
                }
            });
        }

        // Create Review if DONE
        if (status === LessonStatus.DONE) {
            await prisma.review.create({
                data: {
                    lessonId: lesson.id,
                    studentId: student.id,
                    instructorId: instructor.id,
                    rating: faker.number.int({ min: 3, max: 5 }),
                    comment: faker.lorem.sentence(),
                }
            });
        }
    }

    console.log('✅ Seed completed!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
