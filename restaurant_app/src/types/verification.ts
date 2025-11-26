export interface User {
  id: string;
  firstName: string | null;
  lastName: string | null;
  fullName: string;
  email: string | null;
  imageUrl: string;
  username: string | null;
}
