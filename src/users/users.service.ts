import { HttpException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './users.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-users.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { HttpStatus } from '@nestjs/common';



@Injectable()
export class UsersService {
    constructor (
        @InjectRepository(User) private usersRepository: Repository <User>
    ) {}

    create (user: CreateUserDto) {
        const newUser = this.usersRepository.create(user);
        return this.usersRepository.save(newUser)
    }

    findAll() {
        return this.usersRepository.find()
    }

    findOne(id:number) {
        return this.usersRepository.findOneBy({id})
    } 
     async update(id: number, updateUserDto: UpdateUserDto) {
    const userFound = await this.usersRepository.findOneBy({
      id
    });

    if (!userFound) {
      return new HttpException('Usuario no existe', HttpStatus.NOT_FOUND); // O usar new NotFoundException()
    }

    const updatedUser = Object.assign(userFound, updateUserDto); // Actualizamos datos
    return this.usersRepository.save(updatedUser);
  }


}