import { Controller, Post, Body, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthService } from '../auth/auth.service';
import { CreateUserDto } from 'src/models/dtos/create-user-dto';
import { UserDto } from 'src/models/dtos/user-dto';
import type {Request} from 'express';

@Controller('auth')
export class UsersController {
  constructor(private users: UsersService, private auth: AuthService) {}

  @Post('register')
  async register(@Req() req: Request, @Body() body: CreateUserDto) {    

    if(!req["tenantId"]) return { error: 'tenant required' };

    body.tenantId = req["tenantId"];
    
    const user = await this.users.create(body);
    return { id: user.id, email: user.email, role: user.role, tenantId: user.tenantId };
  }

  @Post('login')
  async login(@Body() body: UserDto) {
    const user = await this.users.findByEmail(body.email);
    if (!user) return { error: 'invalid' };
    const validated = await this.auth['validateUser'](body.email, body.password);
    if (!validated) return { error: 'invalid' };
    return await this.auth.login(validated);
  }
}
