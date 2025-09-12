import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(private jwt: JwtService, private prisma: PrismaService) {}

    async validateUser(email: string, password: string): Promise<any> {
        const user = await this.prisma.client.user.findFirst({ where: { email } });

        if(!user) return null;

        const ok = await bcrypt.compare(password, user.passwordHash);
        
        return ok ? user : null;
    }

    async login(user: any) {
        const payload = { email: user.email, sub: user.id, tenantId: user.tenantId, role: user.role };
        return {
            // ToDo: set a proper secret from AuthMopdule
            access_token: await this.jwt.signAsync(payload, { secret: process.env.JWT_SECRET }),
        };
    }
}
