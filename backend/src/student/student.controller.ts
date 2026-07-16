import { Controller, Get, Param, Query } from '@nestjs/common';
import { StudentService } from './student.service';
import { StatisticsDto } from './dto/statistics.dto';
import { TopGroupDto } from './dto/top-group.dto';

@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Get('statistics')
  statistics(@Query() query: StatisticsDto) {
    return this.studentService.getStatistics(query.subject);
  }

  @Get('top/:group')
  getTopByGroup(@Param() query: TopGroupDto) {
    return this.studentService.getTopByGroup(query.group);
  }

  @Get(':sbd')
  findBySbd(@Param('sbd') sbd: string) {
    return this.studentService.findBySbd(sbd);
  }
}

export default StudentController;