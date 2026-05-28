import {Injectable,NotFoundException,} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // CREATE USER
  async create(
    createUserDto: CreateUserDto,
  ) {
    const user =
      this.userRepository.create(
        createUserDto,
      );

    return await this.userRepository.save(
      user,
    );
  }

  // GET ALL USERS
  async findAll() {
    return await this.userRepository.find();
  }

  // GET USER BY ID
  async findOne(id: number) {
    const user =
      await this.userRepository.findOne({
        where: { id },
      });

    if (!user) {
      throw new NotFoundException(
        'User not found',
      );
    }

    return user;
  }

  // UPDATE USER
  async update(
    id: number,
    updateUserDto: UpdateUserDto,
  ) {
    await this.findOne(id);

    await this.userRepository.update(
      id,
      updateUserDto,
    );

    return await this.findOne(id);
  }

  // DELETE USER
  async remove(id: number) {
    const user =
      await this.findOne(id);

    await this.userRepository.remove(
      user,
    );

    return {
      message: 'Delete user successfully',
    };
  }
}