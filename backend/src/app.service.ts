import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Item } from './item.schema.js';

@Injectable()
export class AppService {
  constructor(@InjectModel(Item.name) private itemModel: Model<Item>) {}

  findAll() {
    return this.itemModel.find();
  }

  create(name: string) {
    return this.itemModel.create({ name });
  }

  update(id: string, name: string) {
    return this.itemModel.findByIdAndUpdate(
      id,
      { name },
      { returnDocument: 'after' },
    );
  }

  remove(id: string) {
    return this.itemModel.findByIdAndDelete(id);
  }
}
