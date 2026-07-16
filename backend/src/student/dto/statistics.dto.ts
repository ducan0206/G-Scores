import { IsEnum } from 'class-validator';

export enum Subject {
  math = 'math',
  literature = 'literature',
  foreignLanguage = 'foreignLanguage',
  physics = 'physics',
  chemistry = 'chemistry',
  biology = 'biology',
  history = 'history',
  geography = 'geography',
  civicEducation = 'civicEducation',
}

export class StatisticsDto {
  @IsEnum(Subject, {
    message: 'Invalid subject',
  })
  subject!: Subject;
}