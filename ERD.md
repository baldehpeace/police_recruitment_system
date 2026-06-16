# ERD for Police Recruitment API

This ERD is generated from the Prisma schema in `prisma/schema.prisma`.

```mermaid
erDiagram
    USER {
      Int id PK
      String username UQ
      String password
      String role
      DateTime createdAt
    }
    APPLICANT {
      Int id PK
      String fullName
      String gender
      String nationalId UQ
      String phone
      DateTime createdAt
    }
```

## Notes
- `User` and `Applicant` are the only models defined in the schema.
- There are no relations or foreign keys in the current schema.
- Unique fields: `username` and `nationalId`.
