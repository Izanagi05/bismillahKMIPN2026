# Product Requirements Document (PRD): Database Architecture for InnoForge

## 1. Overview
This document outlines the database schema required to transition the **InnoForge** frontend prototype into a fully dynamic, data-driven web application. The schema maps all frontend entities—including role-based access control, institutional hierarchy, project management, and user interactions—into structured relational tables, utilizing a standard SQL relational model with `BIGINT` primary keys.

## 2. Core Entities & Relationships

The system's architecture revolves around several interconnected pillars:
1. **User & Access Management** (Roles, Users)
2. **Institutional Hierarchy** (Provinsi, Politeknik, Prodi, and Politeknik_Prodi junction)
3. **Project Portfolio** (Projects, Members, Supervisors, Media, Embeddings)
4. **Interactions & Communication** (Inquiries, Bookmarks, Views)
5. **AI Needs Matching** (Need Requests, Campus Distributions)

```mermaid
erDiagram
    PROVINSI ||--o{ POLITEKNIK : "has"
    POLITEKNIK ||--o{ POLITEKNIK_PRODI : "offers"
    PRODI ||--o{ POLITEKNIK_PRODI : "offered at"
    ROLES ||--o{ USERS : "assigned to"
    POLITEKNIK ||--o{ USERS : "managed by (Campus Admin)"
    POLITEKNIK_PRODI ||--o{ USERS : "managed by (Kaprodi)"
    
    POLITEKNIK_PRODI ||--o{ PROJECTS : "produces"
    KATEGORI ||--o{ PROJECTS : "categorizes"
    
    PROJECTS ||--o{ PROJECT_MEMBERS : "has"
    PROJECTS ||--o{ PROJECT_SUPERVISORS : "mentored by"
    PROJECTS ||--o{ PROJECT_MEDIA : "has"
    PROJECTS ||--o{ PROJECT_EMBEDDINGS : "ai representation"
    PROJECTS ||--o{ PROJECT_INQUIRIES : "receives"
    PROJECTS ||--o{ PROJECT_BOOKMARKS : "bookmarked via"
    PROJECTS ||--o{ PROJECT_VIEWS : "viewed via"
    
    NEED_REQUESTS ||--o{ NEED_REQUEST_CAMPUSES : "distributed to"
    POLITEKNIK ||--o{ NEED_REQUEST_CAMPUSES : "receives"
```

---

## 3. Database Schema Definitions

### 3.1. Geography & Institutional Hierarchy

**Table: `provinsi`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `provinsi_id` | BIGINT | PRIMARY KEY |
| `nama` | VARCHAR(100) | NOT NULL |

**Table: `politeknik`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `politeknik_id` | BIGINT | PRIMARY KEY |
| `provinsi_id` | BIGINT | FOREIGN KEY (`provinsi.provinsi_id`) |
| `nama` | VARCHAR(255) | NOT NULL |
| `singkatan` | VARCHAR(50) | |
| `akreditasi` | VARCHAR(10) | |
| `logo_url` | TEXT | NULL |
| `website_url` | TEXT | NULL |
| `nomor_telepon` | VARCHAR(20) | |
| `email` | VARCHAR(255) | |
| `status_kemitraan`| BOOLEAN | DEFAULT FALSE |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

**Table: `prodi`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `prodi_id` | BIGINT | PRIMARY KEY |
| `nama` | VARCHAR(255) | NOT NULL |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

**Table: `politeknik_prodi`** (Junction Table)
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `politeknik_prodi_id`| BIGINT | PRIMARY KEY |
| `politeknik_id` | BIGINT | FOREIGN KEY (`politeknik.politeknik_id`) |
| `prodi_id` | BIGINT | FOREIGN KEY (`prodi.prodi_id`) |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

---

### 3.2. Users & Authentication

**Table: `roles`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `role_id` | BIGINT | PRIMARY KEY |
| `nama` | VARCHAR(100) | NOT NULL (e.g. SUPERADMIN, CAMPUS_ADMIN, KAPRODI) |

**Table: `users`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `user_id` | BIGINT | PRIMARY KEY |
| `role_id` | BIGINT | FOREIGN KEY (`roles.role_id`) |
| `politeknik_id` | BIGINT | NULL, FOREIGN KEY (For Campus Admin) |
| `politeknik_prodi_id`| BIGINT | NULL, FOREIGN KEY (For Kaprodi) |
| `nama` | VARCHAR(255) | NOT NULL |
| `email` | VARCHAR(255) | NOT NULL, UNIQUE |
| `nomor_telepon` | VARCHAR(20) | |
| `password_hash` | TEXT | NOT NULL |
| `foto_profil_url` | TEXT | NULL |
| `is_active` | BOOLEAN | DEFAULT TRUE |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

---

### 3.3. Projects & Innovations

**Table: `kategori`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `kategori_id` | BIGINT | PRIMARY KEY |
| `nama` | VARCHAR(255) | NOT NULL |
| `deskripsi` | TEXT | NULL |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

**Table: `projects`**
*Extended to support frontend fields like hardware, software, tags, and awards.*
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `project_id` | BIGINT | PRIMARY KEY |
| `politeknik_prodi_id`| BIGINT | FOREIGN KEY |
| `kategori_id` | BIGINT | FOREIGN KEY |
| `judul` | VARCHAR(255) | NOT NULL |
| `slug` | VARCHAR(255) | UNIQUE, NOT NULL |
| `deskripsi_singkat`| TEXT | |
| `deskripsi_detail`| TEXT | |
| `tags` | TEXT | NULL (Comma-separated or JSON) |
| `hardware_spec` | TEXT | NULL |
| `software_spec` | TEXT | NULL |
| `ml_spec` | TEXT | NULL |
| `awards` | TEXT | NULL |
| `thumbnail_url` | TEXT | NULL |
| `demo_url` | TEXT | NULL |
| `dokumentasi_url` | TEXT | NULL |
| `repository_url` | TEXT | NULL |
| `jumlah_dilihat` | INTEGER | DEFAULT 0 |
| `jumlah_bookmark` | INTEGER | DEFAULT 0 |
| `is_published` | BOOLEAN | DEFAULT TRUE |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

**Table: `project_members`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `member_id` | BIGINT | PRIMARY KEY |
| `project_id` | BIGINT | FOREIGN KEY |
| `nama` | VARCHAR(255) | NOT NULL |
| `peran` | VARCHAR(100) | |
| `tanggung_jawab` | VARCHAR(255) | |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

**Table: `project_supervisors`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `supervisor_id` | BIGINT | PRIMARY KEY |
| `project_id` | BIGINT | FOREIGN KEY |
| `nama_dosen` | VARCHAR(255) | NOT NULL |
| `spesialisasi` | VARCHAR(255) | NULL (Frontend supervisorSpec) |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

**Table: `project_media`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `media_id` | BIGINT | PRIMARY KEY |
| `project_id` | BIGINT | FOREIGN KEY |
| `jenis_media` | VARCHAR(50) | e.g. IMAGE, DOCUMENT |
| `media_url` | TEXT | NOT NULL |
| `created_at` | TIMESTAMP | |

**Table: `project_embeddings`**
*For AI semantic search capabilities.*
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `embedding_id` | BIGINT | PRIMARY KEY |
| `project_id` | BIGINT | FOREIGN KEY |
| `nama_model` | VARCHAR(100) | |
| `embedding` | VECTOR | PgVector type |
| `dimensi` | INTEGER | |
| `content_hash` | VARCHAR(255) | |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

---

### 3.4. Analytics & Interactions

**Table: `project_inquiries`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `inquiry_id` | BIGINT | PRIMARY KEY |
| `project_id` | BIGINT | FOREIGN KEY |
| `nama_pengirim` | VARCHAR(255) | NOT NULL |
| `email_pengirim` | VARCHAR(255) | NOT NULL |
| `nomor_telepon_pengirim` | VARCHAR(20) | NULL |
| `instansi` | VARCHAR(255) | NULL |
| `pesan` | TEXT | |
| `status` | VARCHAR(50) | NEW, READ, REPLIED |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

**Table: `project_bookmarks`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `bookmark_id` | BIGINT | PRIMARY KEY |
| `project_id` | BIGINT | FOREIGN KEY |
| `visitor_token` | VARCHAR(255) | Identifier for anonymous users |
| `created_at` | TIMESTAMP | |

**Table: `project_views`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `view_id` | BIGINT | PRIMARY KEY |
| `project_id` | BIGINT | FOREIGN KEY |
| `visitor_token` | VARCHAR(255) | |
| `ip_address` | VARCHAR(100) | NULL |
| `created_at` | TIMESTAMP | |

---

### 3.5. System & AI Workflows

**Table: `system_settings`**
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `setting_id` | BIGINT | PRIMARY KEY |
| `setting_key` | VARCHAR(100) | UNIQUE |
| `setting_value` | TEXT | |
| `description` | TEXT | NULL |
| `is_encrypted` | BOOLEAN | DEFAULT FALSE |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

**Table: `need_requests`** (AI Needs Inbox)
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `need_request_id` | BIGINT | PRIMARY KEY |
| `nama_pengirim` | VARCHAR(255) | NOT NULL |
| `email_pengirim` | VARCHAR(255) | NOT NULL |
| `nomor_telepon_pengirim`| VARCHAR(20) | |
| `instansi` | VARCHAR(255) | NULL |
| `deskripsi_masalah`| TEXT | |
| `ekspektasi_solusi`| TEXT | |
| `timeline` | VARCHAR(255) | NULL |
| `ringkasan_ai` | TEXT | AI-generated summary |
| `status` | VARCHAR(50) | e.g. PENDING, PROCESSED |
| `created_at` | TIMESTAMP | |
| `updated_at` | TIMESTAMP | |

**Table: `need_request_campuses`**
*Junction table distributing the industry problem to relevant campuses via AI matching.*
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `need_request_campuses_id`| BIGINT | PRIMARY KEY |
| `need_request_id` | BIGINT | FOREIGN KEY |
| `politeknik_id` | BIGINT | FOREIGN KEY |
| `status` | VARCHAR(50) | e.g. MATCHED, REVIEWED |
| `assigned_at` | TIMESTAMP | |
