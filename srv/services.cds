using {db} from '../db/schema';

service studentService {
    entity students as projection on db.student;
}