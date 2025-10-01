import { Body, Controller, Post, Get, Param, ParseIntPipe, Put} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-users.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {} // minúscula por convención

    @Post() // POST http://localhost:3000/users
    create(@Body() user: CreateUserDto) {
        return this.usersService.create(user);
    }

    @Get() // GET http://localhost:3000/users
    findAll() {
        return this.usersService.findAll();
    }

    @Get(':id') // GET http://localhost:3000/users/
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.findOne(id);          
    }

    
  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    // Tu servicio 'update' ya maneja la lógica de existencia y actualización
    return this.usersService.update(id, updateUserDto);
  }


}
