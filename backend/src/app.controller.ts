import {Body,Controller,Delete,Get,Param,Post,Put,} from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller('items')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  findAll() {
    return this.appService.findAll();
  }

  @Post()
  create(@Body('name') name: string) {
    return this.appService.create(name);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body('name') name: string) {
    return this.appService.update(id, name);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.appService.remove(id);
  }
}
