import { IContact, ListResponse } from 'react-coding-interview-shared/models';

class ContactsClient {
  private apiUrl = 'http://localhost:4001/api/contacts';

  async list(pageNumber = 1, pageSize = 10): Promise<ListResponse<IContact>> {
    const res = await fetch(
      `${this.apiUrl}/list?pageNumber=${pageNumber}&pageSize=${pageSize}`,
    );

    return res.json();
  }

  async edit(
    id: string,
    name: string,
    email: string,
  ): Promise<ListResponse<IContact>> {
    const res = await fetch(`${this.apiUrl}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify({ name, email }),
    });

    return res.json();
  }
}

export const contactsClient = new ContactsClient();
