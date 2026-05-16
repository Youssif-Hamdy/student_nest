import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateQuestionDto } from './dto/create-question.dto';
import { UpdateQuestionDto } from './dto/update-question.dto';
import { Question } from './questions.schema';

@Injectable()
export class QuestionsService {
  constructor(
    @InjectModel(Question.name) private readonly questionModel: Model<Question>,
  ) {}

  async create(dto: CreateQuestionDto): Promise<Question> {
    return this.questionModel.create({
      ...dto,
      points: dto.points ?? 1,
    });
  }

  async findAll(): Promise<Question[]> {
    return this.questionModel.find().exec();
  }

  async findOne(id: string): Promise<Question> {
    const doc = await this.questionModel.findById(id).exec();
    if (!doc) throw new NotFoundException('Record not found');
    return doc;
  }

  async update(id: string, dto: UpdateQuestionDto): Promise<Question> {
    const updated = await this.questionModel
      .findByIdAndUpdate(
        id,
        {
          text: dto.text,
          options: dto.options,
          correctIndex: dto.correctIndex,
          points: dto.points ?? 1,
        },
        { new: true, runValidators: true },
      )
      .exec();

    if (!updated) throw new NotFoundException('Record not found');
    return updated;
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.questionModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException('Record not found');
  }
}
