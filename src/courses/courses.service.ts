import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {


  private courses =[
    {
      id:1,
      name: 'Ciberbullying',
      module:'Seguridad',
      duration: '18min'
    },
    {
      id:2,
      name: 'Ciberbullying',
      module:'Seguridad',
      duration: '18min'
    },
    {
      id:3,
      name: 'Ciberbullying',
      module:'Seguridad',
      duration: '18min'
    },
    {
      id:4,
      name: 'Ciberbullying',
      module:'Seguridad',
      duration: '18min'
    },

  ]



  create(createCourseDto: CreateCourseDto) {
    return 'This action adds a new course';
  }

  findAll() {
    return `This action returns all courses`;
  }

  findOne(id: number) {
    return `This action returns a #${id} course`;
  }

  update(id: number, updateCourseDto: UpdateCourseDto) {
    return `This action updates a #${id} course`;
  }

  remove(id: number) {
    return `This action removes a #${id} course`;
  }
}
