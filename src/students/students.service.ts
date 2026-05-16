import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './students.schema';

@Injectable()
export class StudentsService {
  constructor(
    @InjectModel(Student.name) private readonly studentModel: Model<Student>,
  ) {}

  async create(dto: CreateStudentDto): Promise<Student> {
    try {
      const created = await this.studentModel.create({
        ...dto,
        email: dto.email.trim().toLowerCase(),
      });
      return created;
    } catch (err: unknown) {
      if (this.isDuplicateKey(err)) {
        throw new ConflictException('Email already exists');
      }
      throw err;
    }
  }

  async findAll(): Promise<Student[]> {
    return this.studentModel.find().exec();
  }

  async findOne(id: string): Promise<Student> {
    const doc = await this.studentModel.findById(id).exec();
    if (!doc) throw new NotFoundException('Record not found');
    return doc;
  }

  async update(id: string, dto: UpdateStudentDto): Promise<Student> {
    const payload = {
      ...dto,
      ...(dto.email !== undefined
        ? { email: dto.email.trim().toLowerCase() }
        : {}),
    };

    try {
      const updated = await this.studentModel
        .findByIdAndUpdate(id, payload, { new: true, runValidators: true })
        .exec();

      if (!updated) throw new NotFoundException('Record not found');
      return updated;
    } catch (err: unknown) {
      if (this.isDuplicateKey(err)) {
        throw new ConflictException('Email already exists');
      }
      throw err;
    }
  }

  async remove(id: string): Promise<void> {
    const deleted = await this.studentModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException('Record not found');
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
