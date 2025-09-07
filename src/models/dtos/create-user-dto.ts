import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty({ nullable: true, description: 'The ID of the tenant the user belongs to or null for SUPERADMIN' })
  tenantId: string | null;
  @ApiProperty()
  email: string;
  @ApiProperty()
  password: string;
  @ApiProperty()
  role: string;
}
