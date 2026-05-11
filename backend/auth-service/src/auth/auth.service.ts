import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { supabase } from '../supabase/supabse.client';

@Injectable()
export class AuthService {
  async register(registerDto: RegisterDto) {
    const { email, password, role } = registerDto;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role,
        },
      },
    });

    if (error) {
      throw new BadRequestException(error.message);
    }

    return {
      message: 'User registered successfully',
      user: data.user,
      session: data.session,
    };
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new UnauthorizedException(error.message);
    }

    return {
      message: 'Login successful',
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token,
      user: data.user,
    };
  }

  async getCurrentUser(token: string) {
    const { data, error } = await supabase.auth.getUser(token);

    if (error) {
      throw new UnauthorizedException(error.message);
    }

    return data.user;
  }
}