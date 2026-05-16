import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { Course } from './courses.schema';

@Injectable()
export class CoursesService {
  constructor(
    @InjectModel(Course.name) private readonly courseModel: Model<Course>,
  ) {}

  async create(dto: CreateCourseDto): Promise<Course> {
    try {
      return await this.courseModel.create({
        title: dto.title.trim(),
        description: dto.description?.trim() ?? '',
        isActive: true,
      });
    } catch (err: unknown) {
      if (this.isDuplicateKey(err)) {
        throw new ConflictException('Course title already exists');
      }
      throw err;
    }
  }

  async findAll(): Promise<Course[]> {
    return this.courseModel.find().exec();
  }

  async findOne(id: string): Promise<Course> {
    const doc = await this.courseModel.findById(id).exec();
    if (!doc) throw new NotFoundException('Record not found');
    return doc;
  }

  async update(id: string, dto: UpdateCourseDto): Promise<Course> {
    const payload: Partial<Course> = {};

    if (dto.title !== undefined) payload.title = dto.title.trim();
    if (dto.description !== undefined)
      payload.description = dto.description.trim();

    try {
      const updated = await this.courseModel
        .findByIdAndUpdate(id, payload, { new: true, runValidators: true })
        .exec();

      if (!updated) throw new NotFoundException('Record not found');
      return updated;
    } catch (err: unknown) {
      if (this.isDuplicateKey(err)) {
        throw new ConflictException('Course title already exists');
      }
      throw err;
    }
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.courseModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException('Record not found');
  }

  async activate(id: string): Promise<Course> {
    const updated = await this.courseModel
      .findByIdAndUpdate(id, { isActive: true }, { new: true })
      .exec();

    if (!updated) throw new NotFoundException('Record not found');
    return updated;
  }

  async deactivate(id: string): Promise<Course> {
    const updated = await this.courseModel
      .findByIdAndUpdate(id, { isActive: false }, { new: true })
      .exec();

    if (!updated) throw new NotFoundException('Record not found');
    return updated;
  }

  private isDuplicateKey(err: unknown): boolean {
    return (
      typeof err === 'object' &&
      err !== null &&
      'code' in err &&
      (err as { code: number }).code === 11000
    );
  }
}
