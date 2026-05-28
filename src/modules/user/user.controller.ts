import { Body,Controller,Delete,ForbiddenException,Get,Param,ParseIntPipe,Post,Put,} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UseFilters } from '@nestjs/common';
import {HttpExceptionFilter} from 'src/http-exception.filter';

@Controller('users')
export class UserController {
  constructor(
    private readonly userService: UserService,
  ) {}

  //Create user
  @Post()
  @UseFilters(new HttpExceptionFilter())
  create(@Body() createUserDto: CreateUserDto) {
    //throw new ForbiddenException();//
    return this.userService.create(createUserDto,);
  }

  //Get all user
  @Get()
  findAll() {
    return this.userService.findAll();
    throw new ForbiddenException();
  }

  //Get user by Id
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe)
    id: number,
  ) {
    return this.userService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe)
    id: number,

    @Body()
    updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(id,updateUserDto,);
  }

  //Delete user by Id
  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe)
    id: number,
  ) {
    return this.userService.remove(id);
  }
}