import { IsNotEmpty, IsString } from "class-validator";

export class UpdateUserDto
{
    @IsNotEmpty()
    @IsString()
    name?:string;
    @IsNotEmpty()
    @IsString()
    lastname?:string;
    phone?:string;
    //image?:String;
    //notification_token?:String
}