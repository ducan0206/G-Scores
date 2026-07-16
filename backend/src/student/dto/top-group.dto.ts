import { IsEnum } from 'class-validator';

export enum Group {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D',
}

export class TopGroupDto {
  @IsEnum(Group, {
    message: 'Invalid group',
  })
  group!: Group;
}
