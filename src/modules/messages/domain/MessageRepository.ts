import { Message } from './Message';

export interface MessageRepository {
  getAll(): Promise<Message[]>;
  getById(id: string): Promise<Message | null>;
  getByUserId(userId: string): Promise<Message[]>;
  create(message: Omit<Message, 'id'>): Promise<Message | null>;
  update(message: Partial<Message> & { id: string }): Promise<Message | null>;
  remove(id: string): Promise<Message>;
}
