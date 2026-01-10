--
-- PostgreSQL database dump
--

-- Dumped from database version 16.3 (Debian 16.3-1.pgdg120+1)
-- Dumped by pg_dump version 16.3 (Debian 16.3-1.pgdg120+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public.offers DROP CONSTRAINT IF EXISTS fkq9g39lyw80gjqrjbxkwnljilf;
ALTER TABLE IF EXISTS ONLY public.jobs_benefits DROP CONSTRAINT IF EXISTS fkq4ejgv9uw5js659u2fvwnxhb1;
ALTER TABLE IF EXISTS ONLY public.submissions DROP CONSTRAINT IF EXISTS fkq1j6k19tbi2nl52emm7fc3p6i;
ALTER TABLE IF EXISTS ONLY public.jobs_technologies DROP CONSTRAINT IF EXISTS fkpo0j4bicuo95jf826844behpy;
ALTER TABLE IF EXISTS ONLY public.jobs DROP CONSTRAINT IF EXISTS fklunrv9ems34544ff26wyfa89v;
ALTER TABLE IF EXISTS ONLY public.users_benefits DROP CONSTRAINT IF EXISTS fkjswb5ken4fbp3xjuteo7yfoun;
ALTER TABLE IF EXISTS ONLY public.users_hardware DROP CONSTRAINT IF EXISTS fkjslxtmwexbu4q6lve0ad0f36y;
ALTER TABLE IF EXISTS ONLY public.task_test_cases DROP CONSTRAINT IF EXISTS fkhm4tv0mf2p1p13oclemrjwnv0;
ALTER TABLE IF EXISTS ONLY public.users_projects DROP CONSTRAINT IF EXISTS fkhcr3t491sjt9yk1kmckf6vjo2;
ALTER TABLE IF EXISTS ONLY public.user_submissions DROP CONSTRAINT IF EXISTS fkf55jk9yk4b2r4ultuvax1kvbe;
ALTER TABLE IF EXISTS ONLY public.tasks DROP CONSTRAINT IF EXISTS fke7ftwjhc96xx5ui2e1cbib5k2;
ALTER TABLE IF EXISTS ONLY public.users_technologies DROP CONSTRAINT IF EXISTS fkd7og8lutkuojkytuvooflmyo8;
ALTER TABLE IF EXISTS ONLY public.jobs_specializations DROP CONSTRAINT IF EXISTS fkbk5uq1nl1jwoowdya9tc7kh7v;
ALTER TABLE IF EXISTS ONLY public.submission_task DROP CONSTRAINT IF EXISTS fkb0wnmjiph2g3ita5gvvq2qre7;
ALTER TABLE IF EXISTS ONLY public.adverts DROP CONSTRAINT IF EXISTS fk73jqs2ergjv30ctmm3n5gj3lv;
ALTER TABLE IF EXISTS ONLY public.offers DROP CONSTRAINT IF EXISTS fk56anp01wa3j1bhgnq2yduv1q9;
ALTER TABLE IF EXISTS ONLY public.user_favorites DROP CONSTRAINT IF EXISTS fk4sv7b9w9adr0fjnc4u10exlwm;
ALTER TABLE IF EXISTS ONLY public.jobs_keys DROP CONSTRAINT IF EXISTS fk4beq1it3vpdd79xtea950swd2;
ALTER TABLE IF EXISTS ONLY public.submission_task DROP CONSTRAINT IF EXISTS fk38b48ufh9fsa3hw03upprfjjl;
ALTER TABLE IF EXISTS ONLY public.users_photos DROP CONSTRAINT IF EXISTS fk1budlk23o8317c9xar4pcrfpy;
ALTER TABLE IF EXISTS ONLY public.users DROP CONSTRAINT IF EXISTS users_pkey;
ALTER TABLE IF EXISTS ONLY public.users DROP CONSTRAINT IF EXISTS uk_r43af9ap4edm43mmtq01oddj6;
ALTER TABLE IF EXISTS ONLY public.users DROP CONSTRAINT IF EXISTS uk_6dotkott2kjsp8vw4d0m25fb7;
ALTER TABLE IF EXISTS ONLY public.timers DROP CONSTRAINT IF EXISTS timers_pkey;
ALTER TABLE IF EXISTS ONLY public.tasks DROP CONSTRAINT IF EXISTS tasks_pkey;
ALTER TABLE IF EXISTS ONLY public.submissions DROP CONSTRAINT IF EXISTS submissions_pkey;
ALTER TABLE IF EXISTS ONLY public.submission_notifications DROP CONSTRAINT IF EXISTS submission_notifications_pkey;
ALTER TABLE IF EXISTS ONLY public.offers DROP CONSTRAINT IF EXISTS offers_pkey;
ALTER TABLE IF EXISTS ONLY public.notifications DROP CONSTRAINT IF EXISTS notifications_pkey;
ALTER TABLE IF EXISTS ONLY public.jobs DROP CONSTRAINT IF EXISTS jobs_pkey;
ALTER TABLE IF EXISTS ONLY public.files DROP CONSTRAINT IF EXISTS files_pkey;
ALTER TABLE IF EXISTS ONLY public.categories DROP CONSTRAINT IF EXISTS categories_pkey;
ALTER TABLE IF EXISTS ONLY public.adverts DROP CONSTRAINT IF EXISTS adverts_pkey;
DROP TABLE IF EXISTS public.users_technologies;
DROP TABLE IF EXISTS public.users_projects;
DROP TABLE IF EXISTS public.users_photos;
DROP TABLE IF EXISTS public.users_hardware;
DROP TABLE IF EXISTS public.users_benefits;
DROP TABLE IF EXISTS public.users;
DROP TABLE IF EXISTS public.user_submissions;
DROP TABLE IF EXISTS public.user_favorites;
DROP TABLE IF EXISTS public.timers;
DROP TABLE IF EXISTS public.tasks;
DROP TABLE IF EXISTS public.task_test_cases;
DROP TABLE IF EXISTS public.submissions;
DROP TABLE IF EXISTS public.submission_task;
DROP TABLE IF EXISTS public.submission_notifications;
DROP TABLE IF EXISTS public.offers;
DROP TABLE IF EXISTS public.notifications;
DROP TABLE IF EXISTS public.jobs_technologies;
DROP TABLE IF EXISTS public.jobs_specializations;
DROP TABLE IF EXISTS public.jobs_keys;
DROP TABLE IF EXISTS public.jobs_benefits;
DROP TABLE IF EXISTS public.jobs;
DROP TABLE IF EXISTS public.files;
DROP TABLE IF EXISTS public.categories;
DROP TABLE IF EXISTS public.adverts;
SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: adverts; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.adverts (
    id character varying(255) NOT NULL,
    creation_timestamp timestamp without time zone,
    update_timestamp timestamp without time zone,
    advertiser character varying(255),
    delivery_time integer NOT NULL,
    description character varying(255),
    image_id character varying(255),
    name character varying(255),
    price integer NOT NULL,
    status character varying(255),
    user_id character varying(255),
    job_id character varying(255) NOT NULL
);


ALTER TABLE public.adverts OWNER TO postgres;

--
-- Name: categories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.categories (
    id character varying(255) NOT NULL,
    creation_timestamp timestamp without time zone,
    update_timestamp timestamp without time zone,
    description character varying(255),
    name character varying(255)
);


ALTER TABLE public.categories OWNER TO postgres;

--
-- Name: files; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.files (
    id character varying(255) NOT NULL,
    file_path character varying(255),
    type character varying(255)
);


ALTER TABLE public.files OWNER TO postgres;

--
-- Name: jobs; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.jobs (
    id character varying(255) NOT NULL,
    creation_timestamp timestamp without time zone,
    update_timestamp timestamp without time zone,
    description character varying(255),
    image_id character varying(255),
    name character varying(255),
    about_project character varying(255),
    company_name character varying(255),
    job_type character varying(255),
    location character varying(255),
    "position" character varying(255),
    requirements character varying(255),
    responsibilities character varying(255),
    salary character varying(255),
    work_mode character varying(255),
    working_hours character varying(255),
    company_logo character varying(255),
    category_id character varying(255),
    user_id character varying(255),
    salary_min integer,
    salary_max integer
);


ALTER TABLE public.jobs OWNER TO postgres;

--
-- Name: jobs_benefits; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.jobs_benefits (
    jobs_id character varying(255) NOT NULL,
    benefits character varying(255)
);


ALTER TABLE public.jobs_benefits OWNER TO postgres;

--
-- Name: jobs_keys; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.jobs_keys (
    jobs_id character varying(255) NOT NULL,
    keys character varying(255)
);


ALTER TABLE public.jobs_keys OWNER TO postgres;

--
-- Name: jobs_specializations; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.jobs_specializations (
    jobs_id character varying(255) NOT NULL,
    specializations character varying(255)
);


ALTER TABLE public.jobs_specializations OWNER TO postgres;

--
-- Name: jobs_technologies; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.jobs_technologies (
    jobs_id character varying(255) NOT NULL,
    technologies character varying(255)
);


ALTER TABLE public.jobs_technologies OWNER TO postgres;

--
-- Name: notifications; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.notifications (
    id character varying(255) NOT NULL,
    creation_timestamp timestamp without time zone,
    message character varying(255),
    offer_id character varying(255),
    user_id character varying(255)
);


ALTER TABLE public.notifications OWNER TO postgres;

--
-- Name: offers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.offers (
    id character varying(255) NOT NULL,
    creation_timestamp timestamp without time zone,
    update_timestamp timestamp without time zone,
    offered_price integer NOT NULL,
    status character varying(255),
    user_id character varying(255),
    advert_id character varying(255) NOT NULL,
    candidate_user_id character varying(255),
    company_user_id character varying(255),
    description character varying(255),
    "position" character varying(255),
    salary integer NOT NULL,
    submission_id character varying(255) NOT NULL
);


ALTER TABLE public.offers OWNER TO postgres;

--
-- Name: submission_notifications; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.submission_notifications (
    id character varying(255) NOT NULL,
    creation_timestamp timestamp without time zone,
    job_id character varying(255),
    message character varying(255),
    submission_id character varying(255),
    user_id character varying(255)
);


ALTER TABLE public.submission_notifications OWNER TO postgres;

--
-- Name: submission_task; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.submission_task (
    task_id character varying(255) NOT NULL,
    submission_id character varying(255) NOT NULL
);


ALTER TABLE public.submission_task OWNER TO postgres;

--
-- Name: submissions; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.submissions (
    id character varying(255) NOT NULL,
    creation_timestamp timestamp without time zone,
    update_timestamp timestamp without time zone,
    city character varying(255),
    country character varying(255),
    cv_file_path character varying(255),
    email character varying(255),
    name character varying(255),
    phone_number character varying(255),
    recruitment_source character varying(255),
    region character varying(255),
    surname character varying(255),
    job_id character varying(255),
    cv_file_id character varying(255),
    user_id character varying(255),
    status smallint,
    user_code text,
    test_case_passed integer,
    total_test_cases integer,
    test_cases_passed integer,
    time_used integer
);


ALTER TABLE public.submissions OWNER TO postgres;

--
-- Name: task_test_cases; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.task_test_cases (
    task_id character varying(255) NOT NULL,
    expected_output character varying(255),
    input character varying(255)
);


ALTER TABLE public.task_test_cases OWNER TO postgres;

--
-- Name: tasks; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tasks (
    id character varying(255) NOT NULL,
    creation_timestamp timestamp without time zone,
    update_timestamp timestamp without time zone,
    description character varying(1000),
    submission_id character varying(255),
    category character varying(255),
    code_scaffold character varying(1000),
    difficulty character varying(255),
    function_name character varying(255),
    author character varying(255) DEFAULT 'admin'::character varying,
    language character varying(255),
    input_type character varying(255),
    output_type character varying(255)
);


ALTER TABLE public.tasks OWNER TO postgres;

--
-- Name: timers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.timers (
    submission_id character varying(255) NOT NULL,
    end_time bigint NOT NULL
);


ALTER TABLE public.timers OWNER TO postgres;

--
-- Name: user_favorites; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.user_favorites (
    user_id character varying(255) NOT NULL,
    job_id character varying(255)
);


ALTER TABLE public.user_favorites OWNER TO postgres;

--
-- Name: user_submissions; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.user_submissions (
    user_id character varying(255) NOT NULL,
    submission_id character varying(255)
);


ALTER TABLE public.user_submissions OWNER TO postgres;

--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id character varying(255) NOT NULL,
    creation_timestamp timestamp without time zone,
    update_timestamp timestamp without time zone,
    active character varying(255),
    email character varying(255) NOT NULL,
    password character varying(255) NOT NULL,
    role character varying(255),
    about_me character varying(255),
    address character varying(255),
    city character varying(255),
    country character varying(255),
    first_name character varying(255),
    last_name character varying(255),
    phone_number character varying(255),
    postal_code character varying(255),
    profile_picture character varying(255),
    username character varying(255) NOT NULL,
    company_name character varying(255),
    company_nip character varying(255),
    company_description character varying(255),
    company_location character varying(255),
    region character varying(255)
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: users_benefits; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users_benefits (
    users_id character varying(255) NOT NULL,
    benefits character varying(255)
);


ALTER TABLE public.users_benefits OWNER TO postgres;

--
-- Name: users_hardware; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users_hardware (
    users_id character varying(255) NOT NULL,
    hardware character varying(255)
);


ALTER TABLE public.users_hardware OWNER TO postgres;

--
-- Name: users_photos; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users_photos (
    users_id character varying(255) NOT NULL,
    photos character varying(255)
);


ALTER TABLE public.users_photos OWNER TO postgres;

--
-- Name: users_projects; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users_projects (
    users_id character varying(255) NOT NULL,
    projects character varying(255)
);


ALTER TABLE public.users_projects OWNER TO postgres;

--
-- Name: users_technologies; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users_technologies (
    users_id character varying(255) NOT NULL,
    technologies character varying(255)
);


ALTER TABLE public.users_technologies OWNER TO postgres;

--
-- Data for Name: adverts; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.adverts (id, creation_timestamp, update_timestamp, advertiser, delivery_time, description, image_id, name, price, status, user_id, job_id) FROM stdin;
\.


--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.categories (id, creation_timestamp, update_timestamp, description, name) FROM stdin;
655ba249-7d2b-4fd9-b395-bedd91986f92	2024-05-27 22:02:36.060401	2024-05-27 22:02:36.060953	Category for backend development	Backend
214beef6-8773-4746-9ae1-809ac0afd244	2024-05-27 22:02:55.797522	2024-05-27 22:02:55.797575	Category for DevOps	DevOps
5393addd-72e4-4057-89b3-7c93776377fa	2024-05-27 22:03:02.561771	2024-05-27 22:03:02.561793	Category for data science	Data Science
3b321180-e102-4492-b1ab-b794ff26ff42	2024-05-27 22:02:43.8691	2025-01-16 22:19:50.161742	Category for frontend development	Frontend
99784346-6734-4834-8bde-63af31f31d40	2024-05-27 22:02:48.989724	2025-04-26 19:57:40.869892	Category for fullstack development	Fullstack
\.


--
-- Data for Name: files; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.files (id, file_path, type) FROM stdin;
a64a5494-1eec-455a-8424-9252d0a67d6e	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/a64a5494-1eec-455a-8424-9252d0a67d6e	application/pdf
8b130c3a-becb-4426-8f64-06bd682652a4	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/8b130c3a-becb-4426-8f64-06bd682652a4	application/pdf
1ff26acc-af76-4d0a-ac38-eda00eee90a4	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/1ff26acc-af76-4d0a-ac38-eda00eee90a4.pdf	application/pdf
7c7c65ec-9daa-448c-af6a-a1cd82b048ea	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/7c7c65ec-9daa-448c-af6a-a1cd82b048ea.pdf	application/pdf
e81da717-f021-42cf-aed9-96b0245fbda7	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/e81da717-f021-42cf-aed9-96b0245fbda7.pdf	application/pdf
aaf3b11a-d30d-4a65-b2f3-bab7c30a6185	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/aaf3b11a-d30d-4a65-b2f3-bab7c30a6185.pdf	application/pdf
77678db5-634c-4c62-bca4-931257899672	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/77678db5-634c-4c62-bca4-931257899672.pdf	application/pdf
31d1e0a1-1f97-45c0-95d3-a4ef4c0c8836	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/31d1e0a1-1f97-45c0-95d3-a4ef4c0c8836.pdf	application/pdf
6a768b39-4734-433d-a893-f162c02627a0	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/6a768b39-4734-433d-a893-f162c02627a0.pdf	application/pdf
2e68de1a-60bd-4726-a25b-53e6a7df7ec4	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/2e68de1a-60bd-4726-a25b-53e6a7df7ec4.pdf	application/pdf
8b76f7a9-2073-4b0f-a12c-fe1ed3e30bae	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/8b76f7a9-2073-4b0f-a12c-fe1ed3e30bae.pdf	application/pdf
4701dff1-ee2e-4e8e-aea7-fcef5ff318f4	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/4701dff1-ee2e-4e8e-aea7-fcef5ff318f4.pdf	application/pdf
04adbbda-b891-43c0-ac34-63329b0636c4	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/04adbbda-b891-43c0-ac34-63329b0636c4.pdf	application/pdf
34f069b3-427a-4aad-8468-be59bb4347b4	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/34f069b3-427a-4aad-8468-be59bb4347b4.pdf	application/pdf
0b6b51b1-0a0a-44c3-a2f9-e3b34f681216	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/0b6b51b1-0a0a-44c3-a2f9-e3b34f681216.pdf	application/pdf
4fe04def-0ff8-428b-9aa7-d1016332d45b	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/4fe04def-0ff8-428b-9aa7-d1016332d45b.pdf	application/pdf
29b0e1eb-7031-4058-bb64-11a7f4d411a1	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/29b0e1eb-7031-4058-bb64-11a7f4d411a1.pdf	application/pdf
192ac9b7-f0e4-4ad5-8f76-8305d8736a5c	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/192ac9b7-f0e4-4ad5-8f76-8305d8736a5c.pdf	application/pdf
a7f2d6a2-f5ad-46ab-b18c-5f3bb84a616a	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/a7f2d6a2-f5ad-46ab-b18c-5f3bb84a616a.pdf	application/pdf
09ca4b1d-a8aa-43c5-965b-e0f6f2cd85e5	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/09ca4b1d-a8aa-43c5-965b-e0f6f2cd85e5.pdf	application/pdf
bad51480-3adf-4267-8523-3845fed7884b	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/bad51480-3adf-4267-8523-3845fed7884b.pdf	application/pdf
2efb26e1-0f6a-49f7-9305-63b71605c61f	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/2efb26e1-0f6a-49f7-9305-63b71605c61f.pdf	application/pdf
85bc4806-2644-4e55-8379-ddc6e6caca97	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/85bc4806-2644-4e55-8379-ddc6e6caca97.pdf	application/pdf
4678ec5b-0200-40f6-bef0-2f81382f18c6	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/4678ec5b-0200-40f6-bef0-2f81382f18c6.pdf	application/pdf
21ef6766-fc17-4d26-ac60-c926e88355bf	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/21ef6766-fc17-4d26-ac60-c926e88355bf.pdf	application/pdf
6e47a9ed-712f-4789-9a13-548b2d05b937	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/6e47a9ed-712f-4789-9a13-548b2d05b937.pdf	application/pdf
72f2924b-b05e-4c8a-a9b4-007b80d2bf12	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/72f2924b-b05e-4c8a-a9b4-007b80d2bf12.pdf	application/pdf
86a7ce6d-f1a7-46e7-b856-467b527d73d3	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/86a7ce6d-f1a7-46e7-b856-467b527d73d3.pdf	application/pdf
7abed66c-c8b4-4099-9b86-da05936512ed	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/7abed66c-c8b4-4099-9b86-da05936512ed.pdf	application/pdf
2a4ae06c-4beb-4efd-a07c-8a7fe5713646	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/2a4ae06c-4beb-4efd-a07c-8a7fe5713646.pdf	application/pdf
28b37984-3794-4455-a469-dcb750dfe3da	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/28b37984-3794-4455-a469-dcb750dfe3da.pdf	application/pdf
bc3b969c-9dc6-4716-9e0d-938d32acf12c	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/bc3b969c-9dc6-4716-9e0d-938d32acf12c.pdf	application/pdf
db430d5f-a373-4ec2-814a-7ab4ccdb4176	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/db430d5f-a373-4ec2-814a-7ab4ccdb4176.pdf	application/pdf
dbbc8625-17ae-4a8d-8ddc-d7317c476d1a	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/dbbc8625-17ae-4a8d-8ddc-d7317c476d1a.pdf	application/pdf
78771afa-64e0-4efe-97f6-9db6bfa02d75	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/78771afa-64e0-4efe-97f6-9db6bfa02d75.pdf	application/pdf
34fd8e0d-720c-43df-953a-a7dc2bd7da92	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/34fd8e0d-720c-43df-953a-a7dc2bd7da92.pdf	application/pdf
c371af3c-6ca6-4b96-9051-7efe2c848764	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/c371af3c-6ca6-4b96-9051-7efe2c848764.pdf	application/pdf
a5501763-85c9-4f4b-a672-180f3cc64b0f	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/a5501763-85c9-4f4b-a672-180f3cc64b0f.pdf	application/pdf
15152deb-a3af-4320-a4fb-8eba35579666	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/15152deb-a3af-4320-a4fb-8eba35579666.pdf	application/pdf
fd987f5e-5b5e-4c3c-958a-bb093c810f92	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/fd987f5e-5b5e-4c3c-958a-bb093c810f92.pdf	application/pdf
e43fa7da-6f63-418e-aa81-884f9d4ef78e	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/e43fa7da-6f63-418e-aa81-884f9d4ef78e.pdf	application/pdf
e29aaf1d-0874-438c-8931-b48fd3a43303	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/e29aaf1d-0874-438c-8931-b48fd3a43303.pdf	application/pdf
8283e196-fe81-4729-ae2c-06c77960c7db	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/8283e196-fe81-4729-ae2c-06c77960c7db.pdf	application/pdf
e6ef12df-065e-41e2-bef5-f93c01a5536c	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/e6ef12df-065e-41e2-bef5-f93c01a5536c.pdf	application/pdf
e1fe10a2-0492-4820-aa4d-91064bf58a65	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/e1fe10a2-0492-4820-aa4d-91064bf58a65.pdf	application/pdf
9c55cd66-9b44-45de-ac20-b0fb016cd6da	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/9c55cd66-9b44-45de-ac20-b0fb016cd6da.pdf	application/pdf
260efedf-93f8-4f57-a040-4c37ea236a6c	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/260efedf-93f8-4f57-a040-4c37ea236a6c.pdf	application/pdf
9a0b55ff-f975-4c97-9c2e-22c25dfe4ae4	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/9a0b55ff-f975-4c97-9c2e-22c25dfe4ae4.pdf	application/pdf
5d1082e6-7096-4c92-b73f-8891f139f0aa	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/5d1082e6-7096-4c92-b73f-8891f139f0aa.pdf	application/pdf
eb799859-cfd9-4ba5-b2af-86ed24059fe1	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/eb799859-cfd9-4ba5-b2af-86ed24059fe1.pdf	application/pdf
7d833402-4e1a-46fc-b718-bf201642f064	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/7d833402-4e1a-46fc-b718-bf201642f064.pdf	application/pdf
4e15427a-7bb1-49de-9e7e-d360a785a2e3	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/4e15427a-7bb1-49de-9e7e-d360a785a2e3.pdf	application/pdf
4c4f5ae9-c683-463e-85de-0eef77f52455	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/4c4f5ae9-c683-463e-85de-0eef77f52455.pdf	application/pdf
f4dc120d-7027-4fa9-89c2-431ea291a17e	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/f4dc120d-7027-4fa9-89c2-431ea291a17e.pdf	application/pdf
187d16b9-394e-4e83-a686-e708feceb75d	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/187d16b9-394e-4e83-a686-e708feceb75d.pdf	application/pdf
d18f2aa1-1305-4c73-82e2-301c078f0115	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/d18f2aa1-1305-4c73-82e2-301c078f0115.pdf	application/pdf
ceca2a38-1e01-478b-b3f0-90c29409c844	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/ceca2a38-1e01-478b-b3f0-90c29409c844.pdf	application/pdf
a8198c7f-4b9e-4cd9-bfba-6199b09c954c	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/a8198c7f-4b9e-4cd9-bfba-6199b09c954c.pdf	application/pdf
6f642822-6f18-44a9-9cd7-f008d7cf916c	/Users/olendec/Projekty/bit-hire/backend/file-storage/src/main/resources/attachments/6f642822-6f18-44a9-9cd7-f008d7cf916c.pdf	application/pdf
\.


--
-- Data for Name: jobs; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.jobs (id, creation_timestamp, update_timestamp, description, image_id, name, about_project, company_name, job_type, location, "position", requirements, responsibilities, salary, work_mode, working_hours, company_logo, category_id, user_id, salary_min, salary_max) FROM stdin;
87660198-4df3-4e78-8f7c-6db6f84d68d4	2024-05-27 23:32:26.783533	2025-01-17 01:35:54.084695	\N	\N	\N	Praca nad interfejsami użytkownika.	Google	Pełny etat	Kraków	Frontend Developer 4	Doświadczenie w pracy z Angular i TypeScript.	Rozwój i utrzymanie aplikacji frontendowych.	14,000 - 18,000 PLN	Hybrydowy	40 godzin tygodniowo	https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png	3b321180-e102-4492-b1ab-b794ff26ff42	434e4de6-2422-476d-861c-4c7a37fa8f51	14000	18000
d5e7ec7c-1bfd-40b1-92c4-937d57755abb	2024-05-27 23:32:14.354415	2024-05-27 23:32:14.35445	\N	\N	\N	Praca nad projektami big data.	Amazon	Pełny etat	Gdańsk	Data Scientist	Doświadczenie w pracy z Python i TensorFlow.	Analiza danych i budowa modeli ML.	20,000 - 25,000 PLN	Zdalny	40 godzin tygodniowo	https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg	5393addd-72e4-4057-89b3-7c93776377fa	71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	20000	25000
4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	2024-05-27 16:03:29.953616	2024-05-27 22:23:06.001958	\N	\N	\N	Praca nad wdrożeniami rozwiązań Microsoft dla klientów biznesowych.	Microsoft	Pełny etat	Wrocław	Konsultant IT	Doświadczenie w pracy z technologiami Microsoft (np. Azure, Office 365). Znajomość języka angielskiego.	Doradztwo technologiczne i wdrożenia systemów informatycznych. Szkolenie klientów i wsparcie techniczne.	14,000 - 18,000 PLN	Hybrydowy	40 godzin tygodniowo	https://miro.medium.com/v2/resize:fit:1400/1*MxZpRFN3hnZrCC05s1q73A.png	214beef6-8773-4746-9ae1-809ac0afd244	806370b0-82ee-4d7c-80be-139546905c68	14000	18000
baf5832a-a6f7-4a7a-8a1c-1cafb36c81dd	2024-05-27 16:03:23.042917	2024-05-27 22:22:53.762947	\N	\N	\N	Analiza danych użytkowników w celu poprawy doświadczeń związanych z platformą streamingową.	Netflix	Pełny etat	Kraków	Analityk Danych	Doświadczenie w pracy z SQL i Python. Znajomość narzędzi analitycznych (np. Tableau).	Analiza danych użytkowników i tworzenie raportów. Praca nad poprawą algorytmów rekomendacyjnych.	12,000 - 16,000 PLN	Zdalny	40 godzin tygodniowo	https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456	5393addd-72e4-4057-89b3-7c93776377fa	50412dfb-1940-4ccc-b39a-2cf6c85c8973	12000	16000
48902f65-0b5e-41d8-b028-b407fca05e02	2024-05-27 16:03:11.142387	2024-05-27 22:22:29.594371	\N	\N	\N	Praca nad najnowszymi projektami związanymi z mediami społecznościowymi i sztuczną inteligencją.	Meta	Pełny etat	Warszawa	Inżynier Oprogramowania	Doświadczenie w pracy z React i Node.js. Znajomość systemów kontroli wersji (Git).	Rozwój i utrzymanie aplikacji webowych oraz mobilnych. Współpraca z zespołem programistów i projektantów.	15,000 - 20,000 PLN	Hybrydowy	40 godzin tygodniowo	https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png	99784346-6734-4834-8bde-63af31f31d40	cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	15000	20000
e4d0a86a-eceb-40ad-b2f2-5fd1f3e12990	2024-05-27 16:03:35.501997	2024-05-27 22:24:43.015222	\N	\N	\N	Praca nad rozwojem systemów e-commerce i usług chmurowych dla jednej z największych firm na świecie.	Amazon	Pełny etat	Poznań	Inżynier Oprogramowania	Doświadczenie w programowaniu w językach takich jak Java, Python lub JavaScript. Znajomość systemów kontroli wersji (Git).	Rozwój i utrzymanie aplikacji webowych oraz systemów backendowych. Współpraca z zespołami w różnych lokalizacjach.	14,000 - 20,000 PLN	Hybrydowy	40 godzin tygodniowo	https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg	214beef6-8773-4746-9ae1-809ac0afd244	71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	14000	20000
9afce1af-b087-46e4-b750-898ad8e8745a	2024-05-27 23:27:34.583092	2024-05-27 23:27:34.583618	\N	\N	\N	Praca nad wewnętrznymi systemami firmy.	Meta	Pełny etat	Warszawa	Backend Developer	Doświadczenie w pracy z Node.js i MongoDB.	Rozwój i utrzymanie aplikacji backendowych.	15,000 - 20,000 PLN	Hybrydowy	40 godzin tygodniowo	https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png	655ba249-7d2b-4fd9-b395-bedd91986f92	cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	15000	20000
b7dea7d3-ca97-4bc9-b101-ed335f5ed433	2024-05-27 23:32:20.192155	2024-05-27 23:32:20.192172	\N	\N	\N	Praca nad skalowalnymi systemami.	Meta	Pełny etat	Warszawa	Backend Developer	Doświadczenie w pracy z Java i Spring Boot.	Rozwój i utrzymanie aplikacji backendowych.	15,000 - 20,000 PLN	Zdalny	40 godzin tygodniowo	https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png	655ba249-7d2b-4fd9-b395-bedd91986f92	cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	15000	20000
776388ad-420d-44c6-ae27-0bd02b23e75e	2024-05-27 23:30:57.52681	2024-05-27 23:30:57.526823	\N	\N	\N	Praca nad automatyzacją procesów.	Microsoft	Pełny etat	Poznań	DevOps Engineer	Doświadczenie w pracy z Docker i Kubernetes.	Utrzymanie i rozwój infrastruktury DevOps.	18,000 - 24,000 PLN	Hybrydowy	40 godzin tygodniowo	https://miro.medium.com/v2/resize:fit:1400/1*MxZpRFN3hnZrCC05s1q73A.png	214beef6-8773-4746-9ae1-809ac0afd244	806370b0-82ee-4d7c-80be-139546905c68	18000	24000
4ddf5385-c71f-48d2-bcc1-dae0468835b0	2024-05-27 23:34:53.754402	2024-05-27 23:34:53.754442	\N	\N	\N	Praca nad automatyzacją procesów CI/CD.	Microsoft	Pełny etat	Poznań	DevOps Engineer	Doświadczenie w pracy z AWS i Terraform.	Utrzymanie i rozwój infrastruktury DevOps.	18,000 - 24,000 PLN	Zdalny	40 godzin tygodniowo	https://miro.medium.com/v2/resize:fit:1400/1*MxZpRFN3hnZrCC05s1q73A.png	214beef6-8773-4746-9ae1-809ac0afd244	806370b0-82ee-4d7c-80be-139546905c68	18000	24000
752f7061-f779-4493-ab48-c5ffb972ced2	2024-05-27 23:30:49.838097	2024-05-27 23:30:49.838141	\N	\N	\N	Praca nad aplikacjami end-to-end.	Netflix	Pełny etat	Wrocław	Fullstack Developer	Doświadczenie w pracy z React i Node.js.	Rozwój i utrzymanie aplikacji fullstack.	16,000 - 22,000 PLN	Hybrydowy	40 godzin tygodniowo	https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456	99784346-6734-4834-8bde-63af31f31d40	50412dfb-1940-4ccc-b39a-2cf6c85c8973	16000	22000
ebe88079-702b-4964-91f2-4f26ac64369b	2024-05-27 23:35:45.725516	2024-05-27 23:35:45.725543	\N	\N	\N	Praca nad analizą dużych zbiorów danych.	Amazon	Pełny etat	Gdańsk	Data Scientist	Doświadczenie w pracy z MATLAB i SQL.	Analiza danych i budowa modeli predykcyjnych.	20,000 - 25,000 PLN	Hybrydowy	40 godzin tygodniowo	https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg	5393addd-72e4-4057-89b3-7c93776377fa	71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	20000	25000
02ee8020-a557-417e-8b9d-a19ddc66daf3	2024-05-27 23:36:25.130966	2024-05-27 23:36:25.131006	\N	\N	\N	Praca nad analizą dużych zbiorów danych.	Amazon	Pełny etat	Gdańsk	Data Scientist	Doświadczenie w pracy z Python i Pandas.	Analiza danych i budowa modeli predykcyjnych.	20,000 - 25,000 PLN	Hybrydowy	40 godzin tygodniowo	https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg	5393addd-72e4-4057-89b3-7c93776377fa	71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	20000	25000
a4a4b95c-c52b-41bf-b84b-2f6a6a485303	2024-05-27 23:37:12.476143	2024-05-27 23:37:12.476167	\N	\N	\N	Praca nad analizą dużych zbiorów danych.	Amazon	Pełny etat	Gdańsk	Data Scientist	Doświadczenie w pracy z Julia i SQL.	Analiza danych i budowa modeli predykcyjnych.	20,000 - 25,000 PLN	Zdalny	40 godzin tygodniowo	https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg	5393addd-72e4-4057-89b3-7c93776377fa	71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	20000	25000
95f73d56-b9a0-45b9-9626-ab2d41d15bc2	2024-05-27 23:35:11.134795	2024-05-27 23:35:11.134806	\N	\N	\N	Praca nad zaawansowanymi systemami backendowymi.	Meta	Pełny etat	Warszawa	Backend Developer	Doświadczenie w pracy z Python i Django.	Rozwój i utrzymanie aplikacji backendowych.	15,000 - 20,000 PLN	Hybrydowy	40 godzin tygodniowo	https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png	655ba249-7d2b-4fd9-b395-bedd91986f92	cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	15000	20000
9d1c1fd8-00f2-4b23-9597-3a0eba5372d2	2024-05-27 23:35:38.519528	2024-05-27 23:35:38.519564	\N	\N	\N	Praca nad wdrażaniem procesów CI/CD.	Microsoft	Pełny etat	Poznań	DevOps Engineer	Doświadczenie w pracy z Google Cloud i Kubernetes.	Utrzymanie i rozwój infrastruktury DevOps.	18,000 - 24,000 PLN	Hybrydowy	40 godzin tygodniowo	https://miro.medium.com/v2/resize:fit:1400/1*MxZpRFN3hnZrCC05s1q73A.png	214beef6-8773-4746-9ae1-809ac0afd244	806370b0-82ee-4d7c-80be-139546905c68	18000	24000
fb81ce7c-aea8-4a7a-b9b1-1603d27ba456	2024-05-27 23:36:17.913505	2024-05-27 23:36:17.913516	\N	\N	\N	Praca nad wdrażaniem procesów CI/CD.	Microsoft	Pełny etat	Poznań	DevOps Engineer	Doświadczenie w pracy z Azure i Terraform.	Utrzymanie i rozwój infrastruktury DevOps.	18,000 - 24,000 PLN	Hybrydowy	40 godzin tygodniowo	https://miro.medium.com/v2/resize:fit:1400/1*MxZpRFN3hnZrCC05s1q73A.png	214beef6-8773-4746-9ae1-809ac0afd244	806370b0-82ee-4d7c-80be-139546905c68	18000	24000
31057194-c319-4a27-b61c-f7adf30322a6	2024-05-27 23:35:29.119408	2024-05-27 23:35:29.119432	\N	\N	\N	Praca nad zaawansowanymi systemami aplikacyjnymi.	Netflix	Pełny etat	Wrocław	Fullstack Developer	Doświadczenie w pracy z Angular i Node.js.	Rozwój i utrzymanie aplikacji fullstack.	16,000 - 22,000 PLN	Hybrydowy	40 godzin tygodniowo	https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456	99784346-6734-4834-8bde-63af31f31d40	50412dfb-1940-4ccc-b39a-2cf6c85c8973	16000	22000
24418fff-0ae3-4d73-999e-37fbb1d06f59	2024-05-27 23:36:11.208019	2024-05-27 23:36:11.208097	\N	\N	\N	Praca nad aplikacjami end-to-end.	Netflix	Pełny etat	Wrocław	Fullstack Developer	Doświadczenie w pracy z React i Node.js.	Rozwój i utrzymanie aplikacji fullstack.	16,000 - 22,000 PLN	Zdalny	40 godzin tygodniowo	https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456	99784346-6734-4834-8bde-63af31f31d40	50412dfb-1940-4ccc-b39a-2cf6c85c8973	16000	22000
eb6a5f9f-ebcd-4476-96de-2d045ed2b958	2024-05-27 23:36:45.6458	2024-05-27 23:36:45.645844	\N	\N	\N	Praca nad aplikacjami end-to-end.	Netflix	Pełny etat	Wrocław	Fullstack Developer	Doświadczenie w pracy z Svelte i Node.js.	Rozwój i utrzymanie aplikacji fullstack.	16,000 - 22,000 PLN	Hybrydowy	40 godzin tygodniowo	https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456	99784346-6734-4834-8bde-63af31f31d40	50412dfb-1940-4ccc-b39a-2cf6c85c8973	16000	22000
cd0c11cf-0120-4140-b030-30f2dec42ecd	2024-05-27 23:37:32.745362	2024-05-27 23:37:32.745421	\N	\N	\N	Praca nad interfejsami użytkownika.	Google	Pełny etat	Kraków	Frontend Developer	Doświadczenie w pracy z Ember.js i TypeScript.	Rozwój i utrzymanie aplikacji frontendowych.	14,000 - 18,000 PLN	Zdalny	40 godzin tygodniowo	https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png	3b321180-e102-4492-b1ab-b794ff26ff42	434e4de6-2422-476d-861c-4c7a37fa8f51	14000	18000
10f896bb-961a-4dfc-8079-8e052b1d3200	2024-05-27 23:35:01.859125	2024-05-27 23:35:01.859135	\N	\N	\N	Praca nad analizą dużych zbiorów danych.	Amazon	Pełny etat	Gdańsk	Data Scientist	Doświadczenie w pracy z R i SQL.	Analiza danych i budowa modeli predykcyjnych.	20,000 - 25,000 PLN	Hybrydowy	40 godzin tygodniowo	https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg	5393addd-72e4-4057-89b3-7c93776377fa	71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	20000	25000
db0f367e-9fe4-487d-8729-da7c91c5d90c	2024-05-27 23:37:58.115234	2024-05-27 23:37:58.11529	\N	\N	\N	Praca nad analizą dużych zbiorów danych.	Amazon	Pełny etat	Gdańsk	Data Scientist	Doświadczenie w pracy z SAS i SQL.	Analiza danych i budowa modeli predykcyjnych.	20,000 - 25,000 PLN	Hybrydowy	40 godzin tygodniowo	https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg	5393addd-72e4-4057-89b3-7c93776377fa	71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	20000	25000
b39a8211-89f4-4150-85b2-17bd25dcdab2	2024-05-27 23:38:16.048772	2024-05-27 23:38:16.048796	\N	\N	\N	Praca nad skalowalnymi systemami.	Meta	Pełny etat	Warszawa	Backend Developer	Doświadczenie w pracy z PHP i Laravel.	Rozwój i utrzymanie aplikacji backendowych.	15,000 - 20,000 PLN	Hybrydowy	40 godzin tygodniowo	https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png	655ba249-7d2b-4fd9-b395-bedd91986f92	cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	15000	20000
7de652da-5a80-47db-894a-7a5c055027e6	2024-05-27 23:37:46.563255	2024-05-27 23:37:46.563282	\N	\N	\N	Praca nad wdrażaniem procesów CI/CD.	Microsoft	Pełny etat	Poznań	DevOps Engineer	Doświadczenie w pracy z Kubernetes i Helm.	Utrzymanie i rozwój infrastruktury DevOps.	18,000 - 24,000 PLN	Hybrydowy	40 godzin tygodniowo	https://miro.medium.com/v2/resize:fit:1400/1*MxZpRFN3hnZrCC05s1q73A.png	214beef6-8773-4746-9ae1-809ac0afd244	806370b0-82ee-4d7c-80be-139546905c68	18000	24000
53d27d31-74fa-4fc4-b817-066dc18c5352	2024-05-27 23:38:34.354915	2024-05-27 23:38:34.3551	\N	\N	\N	Praca nad wdrażaniem procesów CI/CD.	Microsoft	Pełny etat	Poznań	DevOps Engineer	Doświadczenie w pracy z OpenShift i Jenkins.	Utrzymanie i rozwój infrastruktury DevOps.	18,000 - 24,000 PLN	Hybrydowy	40 godzin tygodniowo	https://miro.medium.com/v2/resize:fit:1400/1*MxZpRFN3hnZrCC05s1q73A.png	214beef6-8773-4746-9ae1-809ac0afd244	806370b0-82ee-4d7c-80be-139546905c68	18000	24000
b8d7a266-321b-4360-9305-9553ac3f80a7	2024-05-27 23:37:40.505976	2024-05-27 23:37:40.506003	\N	\N	\N	Praca nad aplikacjami end-to-end.	Netflix	Pełny etat	Wrocław	Fullstack Developer	Doświadczenie w pracy z Ruby on Rails i React.	Rozwój i utrzymanie aplikacji fullstack.	16,000 - 22,000 PLN	Zdalny	40 godzin tygodniowo	https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456	99784346-6734-4834-8bde-63af31f31d40	50412dfb-1940-4ccc-b39a-2cf6c85c8973	16000	22000
782ead6d-aa9d-4673-952a-7bcb70ebe5af	2024-05-27 23:36:38.785589	2024-06-18 18:15:16.981511	\N	\N	\N	Praca nad interfejsami użytkownika.	Google	Pełny etat	Kraków	Frontend Developer	Doświadczenie w pracy z Next.js i TypeScript.	Rozwój i utrzymanie aplikacji frontendowych.	14,000 - 18,000 PLN	Zdalny	40 godzin tygodniowo	https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png	3b321180-e102-4492-b1ab-b794ff26ff42	434e4de6-2422-476d-861c-4c7a37fa8f51	14000	18000
57ab1978-fff7-4d1f-bf00-7d7b98e12146	2024-05-27 23:38:43.507429	2024-05-27 23:38:43.507455	\N	\N	\N	Praca nad analizą dużych zbiorów danych.	Amazon	Pełny etat	Gdańsk	Data Scientist	Doświadczenie w pracy z SQL i Tableau.	Analiza danych i budowa modeli predykcyjnych.	20,000 - 25,000 PLN	Zdalny	40 godzin tygodniowo	https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg	5393addd-72e4-4057-89b3-7c93776377fa	71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	20000	25000
859f062e-180d-4fc9-83e7-bfee20d1b0a2	2024-05-27 23:35:53.89798	2024-05-27 23:35:53.898021	\N	\N	\N	Praca nad skalowalnymi systemami.	Meta	Pełny etat	Warszawa	Backend Developer	Doświadczenie w pracy z C# i .NET.	Rozwój i utrzymanie aplikacji backendowych.	15,000 - 20,000 PLN	Hybrydowy	40 godzin tygodniowo	https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png	655ba249-7d2b-4fd9-b395-bedd91986f92	cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	15000	20000
1b4e648b-7717-4f0f-aa88-d1c4ca19cf3e	2024-05-27 23:36:32.305101	2024-05-27 23:36:32.305127	\N	\N	\N	Praca nad skalowalnymi systemami.	Meta	Pełny etat	Warszawa	Backend Developer	Doświadczenie w pracy z Ruby on Rails.	Rozwój i utrzymanie aplikacji backendowych.	15,000 - 20,000 PLN	Zdalny	40 godzin tygodniowo	https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png	655ba249-7d2b-4fd9-b395-bedd91986f92	cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	15000	20000
2eb2ecc6-132a-4576-b06d-252929d72225	2024-05-27 23:37:26.066151	2024-05-27 23:37:26.066182	\N	\N	\N	Praca nad skalowalnymi systemami.	Meta	Pełny etat	Warszawa	Backend Developer	Doświadczenie w pracy z Go i PostgreSQL.	Rozwój i utrzymanie aplikacji backendowych.	15,000 - 20,000 PLN	Hybrydowy	40 godzin tygodniowo	https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png	655ba249-7d2b-4fd9-b395-bedd91986f92	cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	15000	20000
37724789-9761-4ed2-8544-46c3597e5d66	2024-05-27 23:32:35.881033	2024-05-27 23:32:35.88106	\N	\N	\N	Praca nad systemami wewnętrznymi.	Netflix	Pełny etat	Wrocław	Fullstack Developer	Doświadczenie w pracy z Vue.js i Node.js.	Rozwój i utrzymanie aplikacji fullstack.	16,000 - 22,000 PLN	Zdalny	40 godzin tygodniowo	https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456	99784346-6734-4834-8bde-63af31f31d40	50412dfb-1940-4ccc-b39a-2cf6c85c8973	16000	22000
b71297d0-353c-4f7c-85d6-e7609b66f962	2024-05-27 23:38:28.417412	2024-05-27 23:38:28.417464	\N	\N	\N	Praca nad aplikacjami end-to-end.	Netflix	Pełny etat	Wrocław	Fullstack Developer	Doświadczenie w pracy z Django i React.	Rozwój i utrzymanie aplikacji fullstack.	16,000 - 22,000 PLN	Zdalny	40 godzin tygodniowo	https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456	99784346-6734-4834-8bde-63af31f31d40	50412dfb-1940-4ccc-b39a-2cf6c85c8973	16000	22000
45c65f4b-2f69-4bc7-9825-9d2d258a48e8	2024-05-27 23:38:22.267307	2024-05-27 23:38:22.26732	\N	\N	\N	Praca nad interfejsami użytkownika.	Google	Pełny etat	Kraków	Frontend Developer	Doświadczenie w pracy z React Native i TypeScript.	Rozwój i utrzymanie aplikacji frontendowych.	14,000 - 18,000 PLN	Hybrydowy	40 godzin tygodniowo	https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png	3b321180-e102-4492-b1ab-b794ff26ff42	434e4de6-2422-476d-861c-4c7a37fa8f51	14000	18000
5eb67e0a-e371-4937-9d30-ce18baec78d0	2024-05-27 23:29:32.574822	2024-05-30 16:30:54.926633	\N	\N	\N	Praca nad aplikacjami użytkownika końcowego.	Google	Pełny etat	Kraków	Frontend Developer	Doświadczenie w pracy z React i Redux.	Rozwój i utrzymanie aplikacji frontendowych.	14,000 - 18,000 PLN	Zdalny	40 godzin tygodniowo	https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png	3b321180-e102-4492-b1ab-b794ff26ff42	434e4de6-2422-476d-861c-4c7a37fa8f51	14000	18000
d8e3e074-c0b0-4865-bcae-e45ffd6fc0a6	2024-05-27 23:35:19.605004	2024-06-18 17:47:57.487975	\N	\N	\N	Praca nad zaawansowanymi interfejsami użytkownika.	Google	Pełny etat	Kraków	Frontend Developer 1	Doświadczenie w pracy z Vue.js i Nuxt.js.	Rozwój i utrzymanie aplikacji frontendowych.	14,000 - 18,000 PLN	Hybrydowy	40 godzin tygodniowo	https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png	3b321180-e102-4492-b1ab-b794ff26ff42	434e4de6-2422-476d-861c-4c7a37fa8f51	14000	18000
cf6e5e9b-d4b5-4fb1-88e8-2d6d543ac1bc	2024-05-27 23:36:00.998063	2024-06-18 17:58:26.096086	\N	\N	\N	Praca nad interfejsami użytkownika.	Google	Pełny etat	Kraków	Frontend Developer 2 	Doświadczenie w pracy z Svelte i TypeScript.	Rozwój i utrzymanie aplikacji frontendowych.	14,000 - 18,000 PLN	Zdalny	40 godzin tygodniowo	https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png	3b321180-e102-4492-b1ab-b794ff26ff42	434e4de6-2422-476d-861c-4c7a37fa8f51	14000	18000
b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	2024-05-27 15:57:11.978494	2025-04-30 10:22:17.261742	\N	\N	\N	Projekt polega na tworzeniu nowoczesnych aplikacji webowych dla użytkowników na całym świecie. Praca w dynamicznym zespole, który kładzie nacisk na innowacje i jakość.	Google	Pełny etat	Warszawa	Software Developer	Znajomość języka Java, JavaScript, doświadczenie w pracy z bazami danych, umiejętność pracy w zespole, dobra znajomość języka angielskiego.	Rozwój i utrzymanie aplikacji internetowych, współpraca z zespołem programistów, udział w spotkaniach projektowych.	15,000 - 20,000 PLN	Hybrydowy	40 godzin tygodniowo	https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png	99784346-6734-4834-8bde-63af31f31d40	434e4de6-2422-476d-861c-4c7a37fa8f51	22000	28000
\.


--
-- Data for Name: jobs_benefits; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.jobs_benefits (jobs_id, benefits) FROM stdin;
4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	Elastyczne godziny pracy, Praca zdalna
baf5832a-a6f7-4a7a-8a1c-1cafb36c81dd	Elastyczne godziny pracy, Praca zdalna
48902f65-0b5e-41d8-b028-b407fca05e02	Elastyczne godziny pracy, Praca zdalna
e4d0a86a-eceb-40ad-b2f2-5fd1f3e12990	Elastyczne godziny pracy, Praca zdalna
d5e7ec7c-1bfd-40b1-92c4-937d57755abb	Elastyczne godziny pracy, Praca zdalna
9afce1af-b087-46e4-b750-898ad8e8745a	Elastyczne godziny pracy, Praca zdalna
b7dea7d3-ca97-4bc9-b101-ed335f5ed433	Elastyczne godziny pracy, Praca zdalna
776388ad-420d-44c6-ae27-0bd02b23e75e	Elastyczne godziny pracy, Praca zdalna
4ddf5385-c71f-48d2-bcc1-dae0468835b0	Elastyczne godziny pracy, Praca zdalna
752f7061-f779-4493-ab48-c5ffb972ced2	Elastyczne godziny pracy, Praca zdalna
ebe88079-702b-4964-91f2-4f26ac64369b	Elastyczne godziny pracy, Praca zdalna
02ee8020-a557-417e-8b9d-a19ddc66daf3	Elastyczne godziny pracy, Praca zdalna
a4a4b95c-c52b-41bf-b84b-2f6a6a485303	Elastyczne godziny pracy, Praca zdalna
95f73d56-b9a0-45b9-9626-ab2d41d15bc2	Elastyczne godziny pracy, Praca zdalna
9d1c1fd8-00f2-4b23-9597-3a0eba5372d2	Elastyczne godziny pracy, Praca zdalna
fb81ce7c-aea8-4a7a-b9b1-1603d27ba456	Elastyczne godziny pracy, Praca zdalna
31057194-c319-4a27-b61c-f7adf30322a6	Elastyczne godziny pracy, Praca zdalna
24418fff-0ae3-4d73-999e-37fbb1d06f59	Elastyczne godziny pracy, Praca zdalna
eb6a5f9f-ebcd-4476-96de-2d045ed2b958	Elastyczne godziny pracy, Praca zdalna
cd0c11cf-0120-4140-b030-30f2dec42ecd	Elastyczne godziny pracy, Praca zdalna
10f896bb-961a-4dfc-8079-8e052b1d3200	Elastyczne godziny pracy, Praca zdalna
db0f367e-9fe4-487d-8729-da7c91c5d90c	Elastyczne godziny pracy, Praca zdalna
b39a8211-89f4-4150-85b2-17bd25dcdab2	Elastyczne godziny pracy, Praca zdalna
7de652da-5a80-47db-894a-7a5c055027e6	Elastyczne godziny pracy, Praca zdalna
53d27d31-74fa-4fc4-b817-066dc18c5352	Elastyczne godziny pracy, Praca zdalna
b8d7a266-321b-4360-9305-9553ac3f80a7	Elastyczne godziny pracy, Praca zdalna
782ead6d-aa9d-4673-952a-7bcb70ebe5af	Elastyczne godziny pracy, Praca zdalna
57ab1978-fff7-4d1f-bf00-7d7b98e12146	Elastyczne godziny pracy, Praca zdalna
859f062e-180d-4fc9-83e7-bfee20d1b0a2	Elastyczne godziny pracy, Praca zdalna
1b4e648b-7717-4f0f-aa88-d1c4ca19cf3e	Elastyczne godziny pracy, Praca zdalna
2eb2ecc6-132a-4576-b06d-252929d72225	Elastyczne godziny pracy, Praca zdalna
37724789-9761-4ed2-8544-46c3597e5d66	Elastyczne godziny pracy, Praca zdalna
b71297d0-353c-4f7c-85d6-e7609b66f962	Elastyczne godziny pracy, Praca zdalna
45c65f4b-2f69-4bc7-9825-9d2d258a48e8	Elastyczne godziny pracy, Praca zdalna
5eb67e0a-e371-4937-9d30-ce18baec78d0	Elastyczne godziny pracy, Praca zdalna
d8e3e074-c0b0-4865-bcae-e45ffd6fc0a6	Elastyczne godziny pracy, Praca zdalna
cf6e5e9b-d4b5-4fb1-88e8-2d6d543ac1bc	Elastyczne godziny pracy, Praca zdalna
87660198-4df3-4e78-8f7c-6db6f84d68d4	Elastyczne godziny pracy, Praca zdalna
b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	Elastyczne godziny pracy, Praca zdalna
\.


--
-- Data for Name: jobs_keys; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.jobs_keys (jobs_id, keys) FROM stdin;
\.


--
-- Data for Name: jobs_specializations; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.jobs_specializations (jobs_id, specializations) FROM stdin;
48902f65-0b5e-41d8-b028-b407fca05e02	Rozwój oprogramowania
48902f65-0b5e-41d8-b028-b407fca05e02	Inżynieria systemów
baf5832a-a6f7-4a7a-8a1c-1cafb36c81dd	Analiza danych
baf5832a-a6f7-4a7a-8a1c-1cafb36c81dd	Statystyka
4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	Konsulting IT
4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	Chmura obliczeniowa
e4d0a86a-eceb-40ad-b2f2-5fd1f3e12990	Rozwój oprogramowania
e4d0a86a-eceb-40ad-b2f2-5fd1f3e12990	Inżynieria systemów
9afce1af-b087-46e4-b750-898ad8e8745a	Backend Development
5eb67e0a-e371-4937-9d30-ce18baec78d0	Frontend Development
752f7061-f779-4493-ab48-c5ffb972ced2	Fullstack Development
776388ad-420d-44c6-ae27-0bd02b23e75e	DevOps
d5e7ec7c-1bfd-40b1-92c4-937d57755abb	Data Science
b7dea7d3-ca97-4bc9-b101-ed335f5ed433	Backend Development
37724789-9761-4ed2-8544-46c3597e5d66	Fullstack Development
4ddf5385-c71f-48d2-bcc1-dae0468835b0	DevOps
10f896bb-961a-4dfc-8079-8e052b1d3200	Data Science
95f73d56-b9a0-45b9-9626-ab2d41d15bc2	Backend Development
31057194-c319-4a27-b61c-f7adf30322a6	Fullstack Development
9d1c1fd8-00f2-4b23-9597-3a0eba5372d2	DevOps
ebe88079-702b-4964-91f2-4f26ac64369b	Data Science
859f062e-180d-4fc9-83e7-bfee20d1b0a2	Backend Development
24418fff-0ae3-4d73-999e-37fbb1d06f59	Fullstack Development
fb81ce7c-aea8-4a7a-b9b1-1603d27ba456	DevOps
02ee8020-a557-417e-8b9d-a19ddc66daf3	Data Science
1b4e648b-7717-4f0f-aa88-d1c4ca19cf3e	Backend Development
eb6a5f9f-ebcd-4476-96de-2d045ed2b958	Fullstack Development
a4a4b95c-c52b-41bf-b84b-2f6a6a485303	Data Science
2eb2ecc6-132a-4576-b06d-252929d72225	Backend Development
cd0c11cf-0120-4140-b030-30f2dec42ecd	Frontend Development
b8d7a266-321b-4360-9305-9553ac3f80a7	Fullstack Development
7de652da-5a80-47db-894a-7a5c055027e6	DevOps
db0f367e-9fe4-487d-8729-da7c91c5d90c	Data Science
b39a8211-89f4-4150-85b2-17bd25dcdab2	Backend Development
45c65f4b-2f69-4bc7-9825-9d2d258a48e8	Frontend Development
b71297d0-353c-4f7c-85d6-e7609b66f962	Fullstack Development
53d27d31-74fa-4fc4-b817-066dc18c5352	DevOps
57ab1978-fff7-4d1f-bf00-7d7b98e12146	Data Science
d8e3e074-c0b0-4865-bcae-e45ffd6fc0a6	Frontend Development
cf6e5e9b-d4b5-4fb1-88e8-2d6d543ac1bc	Frontend Development
782ead6d-aa9d-4673-952a-7bcb70ebe5af	Frontend Development
87660198-4df3-4e78-8f7c-6db6f84d68d4	Frontend Development
b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	Backend Development
b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	Frontend Development
b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	Database Management
\.


--
-- Data for Name: jobs_technologies; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.jobs_technologies (jobs_id, technologies) FROM stdin;
87660198-4df3-4e78-8f7c-6db6f84d68d4	Angular
87660198-4df3-4e78-8f7c-6db6f84d68d4	TypeScript
87660198-4df3-4e78-8f7c-6db6f84d68d4	CSS
48902f65-0b5e-41d8-b028-b407fca05e02	React
48902f65-0b5e-41d8-b028-b407fca05e02	Node.js
48902f65-0b5e-41d8-b028-b407fca05e02	GraphQL
baf5832a-a6f7-4a7a-8a1c-1cafb36c81dd	SQL
baf5832a-a6f7-4a7a-8a1c-1cafb36c81dd	Python
baf5832a-a6f7-4a7a-8a1c-1cafb36c81dd	Tableau
4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	Azure
4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	Office 365
4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	Power BI
e4d0a86a-eceb-40ad-b2f2-5fd1f3e12990	Java
e4d0a86a-eceb-40ad-b2f2-5fd1f3e12990	Python
e4d0a86a-eceb-40ad-b2f2-5fd1f3e12990	AWS
9afce1af-b087-46e4-b750-898ad8e8745a	Node.js
9afce1af-b087-46e4-b750-898ad8e8745a	MongoDB
9afce1af-b087-46e4-b750-898ad8e8745a	Express.js
5eb67e0a-e371-4937-9d30-ce18baec78d0	React
5eb67e0a-e371-4937-9d30-ce18baec78d0	Redux
5eb67e0a-e371-4937-9d30-ce18baec78d0	TypeScript
752f7061-f779-4493-ab48-c5ffb972ced2	React
752f7061-f779-4493-ab48-c5ffb972ced2	Node.js
752f7061-f779-4493-ab48-c5ffb972ced2	GraphQL
776388ad-420d-44c6-ae27-0bd02b23e75e	Docker
776388ad-420d-44c6-ae27-0bd02b23e75e	Kubernetes
776388ad-420d-44c6-ae27-0bd02b23e75e	Terraform
d5e7ec7c-1bfd-40b1-92c4-937d57755abb	Python
d5e7ec7c-1bfd-40b1-92c4-937d57755abb	TensorFlow
d5e7ec7c-1bfd-40b1-92c4-937d57755abb	SQL
b7dea7d3-ca97-4bc9-b101-ed335f5ed433	Java
b7dea7d3-ca97-4bc9-b101-ed335f5ed433	Spring Boot
b7dea7d3-ca97-4bc9-b101-ed335f5ed433	MySQL
37724789-9761-4ed2-8544-46c3597e5d66	Vue.js
37724789-9761-4ed2-8544-46c3597e5d66	Node.js
37724789-9761-4ed2-8544-46c3597e5d66	PostgreSQL
4ddf5385-c71f-48d2-bcc1-dae0468835b0	AWS
4ddf5385-c71f-48d2-bcc1-dae0468835b0	Terraform
4ddf5385-c71f-48d2-bcc1-dae0468835b0	Jenkins
10f896bb-961a-4dfc-8079-8e052b1d3200	R
10f896bb-961a-4dfc-8079-8e052b1d3200	SQL
10f896bb-961a-4dfc-8079-8e052b1d3200	Hadoop
95f73d56-b9a0-45b9-9626-ab2d41d15bc2	Python
95f73d56-b9a0-45b9-9626-ab2d41d15bc2	Django
95f73d56-b9a0-45b9-9626-ab2d41d15bc2	PostgreSQL
31057194-c319-4a27-b61c-f7adf30322a6	Angular
31057194-c319-4a27-b61c-f7adf30322a6	Node.js
31057194-c319-4a27-b61c-f7adf30322a6	MySQL
9d1c1fd8-00f2-4b23-9597-3a0eba5372d2	Google Cloud
9d1c1fd8-00f2-4b23-9597-3a0eba5372d2	Kubernetes
9d1c1fd8-00f2-4b23-9597-3a0eba5372d2	CI/CD
ebe88079-702b-4964-91f2-4f26ac64369b	MATLAB
ebe88079-702b-4964-91f2-4f26ac64369b	SQL
ebe88079-702b-4964-91f2-4f26ac64369b	Hadoop
859f062e-180d-4fc9-83e7-bfee20d1b0a2	C#
859f062e-180d-4fc9-83e7-bfee20d1b0a2	.NET
859f062e-180d-4fc9-83e7-bfee20d1b0a2	SQL Server
24418fff-0ae3-4d73-999e-37fbb1d06f59	React
24418fff-0ae3-4d73-999e-37fbb1d06f59	Node.js
24418fff-0ae3-4d73-999e-37fbb1d06f59	MongoDB
fb81ce7c-aea8-4a7a-b9b1-1603d27ba456	Azure
fb81ce7c-aea8-4a7a-b9b1-1603d27ba456	Terraform
fb81ce7c-aea8-4a7a-b9b1-1603d27ba456	Jenkins
02ee8020-a557-417e-8b9d-a19ddc66daf3	Python
02ee8020-a557-417e-8b9d-a19ddc66daf3	Pandas
02ee8020-a557-417e-8b9d-a19ddc66daf3	SQL
1b4e648b-7717-4f0f-aa88-d1c4ca19cf3e	Ruby on Rails
1b4e648b-7717-4f0f-aa88-d1c4ca19cf3e	PostgreSQL
1b4e648b-7717-4f0f-aa88-d1c4ca19cf3e	Redis
b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	Java
eb6a5f9f-ebcd-4476-96de-2d045ed2b958	Svelte
eb6a5f9f-ebcd-4476-96de-2d045ed2b958	Node.js
eb6a5f9f-ebcd-4476-96de-2d045ed2b958	PostgreSQL
b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	JavaScript
b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	SQL
b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	React
a4a4b95c-c52b-41bf-b84b-2f6a6a485303	Julia
a4a4b95c-c52b-41bf-b84b-2f6a6a485303	SQL
a4a4b95c-c52b-41bf-b84b-2f6a6a485303	Hadoop
2eb2ecc6-132a-4576-b06d-252929d72225	Go
2eb2ecc6-132a-4576-b06d-252929d72225	PostgreSQL
2eb2ecc6-132a-4576-b06d-252929d72225	Redis
cd0c11cf-0120-4140-b030-30f2dec42ecd	Ember.js
cd0c11cf-0120-4140-b030-30f2dec42ecd	TypeScript
cd0c11cf-0120-4140-b030-30f2dec42ecd	CSS
b8d7a266-321b-4360-9305-9553ac3f80a7	Ruby on Rails
b8d7a266-321b-4360-9305-9553ac3f80a7	React
b8d7a266-321b-4360-9305-9553ac3f80a7	PostgreSQL
7de652da-5a80-47db-894a-7a5c055027e6	Kubernetes
7de652da-5a80-47db-894a-7a5c055027e6	Helm
7de652da-5a80-47db-894a-7a5c055027e6	CI/CD
db0f367e-9fe4-487d-8729-da7c91c5d90c	SAS
db0f367e-9fe4-487d-8729-da7c91c5d90c	SQL
db0f367e-9fe4-487d-8729-da7c91c5d90c	Hadoop
b39a8211-89f4-4150-85b2-17bd25dcdab2	PHP
b39a8211-89f4-4150-85b2-17bd25dcdab2	Laravel
b39a8211-89f4-4150-85b2-17bd25dcdab2	MySQL
45c65f4b-2f69-4bc7-9825-9d2d258a48e8	React Native
45c65f4b-2f69-4bc7-9825-9d2d258a48e8	TypeScript
45c65f4b-2f69-4bc7-9825-9d2d258a48e8	CSS
b71297d0-353c-4f7c-85d6-e7609b66f962	Django
b71297d0-353c-4f7c-85d6-e7609b66f962	React
b71297d0-353c-4f7c-85d6-e7609b66f962	PostgreSQL
53d27d31-74fa-4fc4-b817-066dc18c5352	OpenShift
53d27d31-74fa-4fc4-b817-066dc18c5352	Jenkins
53d27d31-74fa-4fc4-b817-066dc18c5352	CI/CD
57ab1978-fff7-4d1f-bf00-7d7b98e12146	SQL
57ab1978-fff7-4d1f-bf00-7d7b98e12146	Tableau
57ab1978-fff7-4d1f-bf00-7d7b98e12146	Hadoop
d8e3e074-c0b0-4865-bcae-e45ffd6fc0a6	Vue.js
d8e3e074-c0b0-4865-bcae-e45ffd6fc0a6	Nuxt.js
d8e3e074-c0b0-4865-bcae-e45ffd6fc0a6	JavaScript
cf6e5e9b-d4b5-4fb1-88e8-2d6d543ac1bc	Svelte
cf6e5e9b-d4b5-4fb1-88e8-2d6d543ac1bc	TypeScript
cf6e5e9b-d4b5-4fb1-88e8-2d6d543ac1bc	CSS
782ead6d-aa9d-4673-952a-7bcb70ebe5af	Next.js
782ead6d-aa9d-4673-952a-7bcb70ebe5af	TypeScript
782ead6d-aa9d-4673-952a-7bcb70ebe5af	CSS
\.


--
-- Data for Name: notifications; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.notifications (id, creation_timestamp, message, offer_id, user_id) FROM stdin;
\.


--
-- Data for Name: offers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.offers (id, creation_timestamp, update_timestamp, offered_price, status, user_id, advert_id, candidate_user_id, company_user_id, description, "position", salary, submission_id) FROM stdin;
\.


--
-- Data for Name: submission_notifications; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.submission_notifications (id, creation_timestamp, job_id, message, submission_id, user_id) FROM stdin;
0ee164fb-8889-4b79-9d54-c37c67c84d63	2024-07-07 18:06:17.575953	4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	You have received new submission for job offer that you own	e24fdc90-df76-4366-85e8-e03e2684649e	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
f5a3ac76-2031-4b32-b478-79d4d3e1c563	2024-07-09 17:39:29.335794	87660198-4df3-4e78-8f7c-6db6f84d68d4	New submission for job Frontend Developer 4 has been created.	1d305390-42f8-4116-bf70-1e55cb2fa83e	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
e49c5213-d7b3-4b42-804f-01105b0b87d0	2024-07-09 17:50:55.996401	cf6e5e9b-d4b5-4fb1-88e8-2d6d543ac1bc	New submission for job Frontend Developer 2  has been created.	f0244744-ad81-456f-b5d9-faf00de72277	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
a5f79b06-a5ea-4866-8d5e-4075e6d2d97b	2024-07-09 18:02:13.795074	87660198-4df3-4e78-8f7c-6db6f84d68d4	New submission for job Frontend Developer 4 has been created.	481d9d8d-6293-46b2-947a-2b227a77af8a	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
a6f14a3e-123d-44b5-afcd-2499475d14a1	2024-07-09 18:09:28.068292	87660198-4df3-4e78-8f7c-6db6f84d68d4	New submission for job Frontend Developer 4 has been created.	e8427710-9d61-4f2b-a0de-2b1f9760f000	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
531e5ab3-ae7a-4569-915d-919c0069b491	2024-07-09 18:24:35.37977	d8e3e074-c0b0-4865-bcae-e45ffd6fc0a6	New submission for job Frontend Developer 1 has been created.	22c9f1cc-faf6-4995-a578-6d4f826bcb72	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
f11add21-3a06-4dc8-a9ad-b6eab6ceb1d9	2024-07-09 18:29:09.290943	87660198-4df3-4e78-8f7c-6db6f84d68d4	New submission for job Frontend Developer 4 has been created.	6b9a86d8-d3c7-4066-a4ea-9e506c25ab32	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
086de871-8902-4ab5-a090-f8e395e182b6	2024-07-09 18:32:46.251376	87660198-4df3-4e78-8f7c-6db6f84d68d4	New submission for job Frontend Developer 4 has been created.	a86b3586-a78a-4e5c-a992-abb17d169c35	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
cb3ff8b1-3b78-4e87-8fd5-cf75758454d9	2024-07-19 19:06:59.611823	d8e3e074-c0b0-4865-bcae-e45ffd6fc0a6	New submission for job Frontend Developer 1 has been created.	eaccc143-28b4-4e54-8cdd-5b56462dfb8a	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
8439aedd-f37f-4f85-9e3a-3c75491548fe	2025-01-21 10:52:11.300655	cf6e5e9b-d4b5-4fb1-88e8-2d6d543ac1bc	New submission for job Frontend Developer 2  has been created.	6a817812-33ad-49a8-b83a-bf3bb5ddb99f	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
32e65c38-86b1-4f18-a011-dda94c0a5fd7	2025-01-21 11:16:20.360473	cf6e5e9b-d4b5-4fb1-88e8-2d6d543ac1bc	New submission for job Frontend Developer 2  has been created.	1900efc1-88d5-47d6-ae4e-fec05363e110	8d0b9243-9cc4-44e1-9911-0b65cad928f6
a3ec749d-eb82-4d27-8d6d-202e955812bc	2025-04-18 23:37:33.363843	d8e3e074-c0b0-4865-bcae-e45ffd6fc0a6	New submission for job Frontend Developer 1 has been created.	c3db60c3-bb21-4937-9f93-0dd9859397a5	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
772f0f87-b112-46b0-9f32-a4f8b60bf0eb	2025-04-19 00:17:13.078873	cf6e5e9b-d4b5-4fb1-88e8-2d6d543ac1bc	New submission for job Frontend Developer 2  has been created.	ce267fab-d2c5-415e-b7dc-441bd9f1ba94	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
0bece37b-4e2d-4bd7-a40b-ae364962f2ed	2025-04-21 17:31:41.017607	b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	New submission for job Software Developer has been created.	23423dba-dcdc-45ed-a4de-35a1156930fb	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
bd9c7cac-782a-4ab7-8780-dd863f031ef5	2025-04-21 18:07:14.431554	57ab1978-fff7-4d1f-bf00-7d7b98e12146	New submission for job Data Scientist has been created.	e724a856-9110-4cec-8745-95665ac0e929	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
5cbab445-dafb-497f-a8b4-012443bbb4e8	2025-04-21 18:07:35.01136	b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	New submission for job Software Developer has been created.	3517fa6e-eb78-43f2-89fd-b9b4e2629cda	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
f4d82011-bea4-4852-8ef0-154c678ac818	2025-05-06 02:43:47.44646	87660198-4df3-4e78-8f7c-6db6f84d68d4	New submission for job Frontend Developer 4 has been created.	2d941a4f-fced-4061-8d59-7787c816ece1	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
ad62293e-50d8-4ce4-8224-39e68b6fb240	2025-05-06 02:44:30.129291	b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	New submission for job Software Developer has been created.	7f129a33-4555-47c3-83ab-aeba013a766a	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
caf77411-60c8-4245-853d-cf17f9d012be	2025-06-26 22:14:34.025636	776388ad-420d-44c6-ae27-0bd02b23e75e	New submission for job DevOps Engineer has been created.	ca83f739-5118-4ad6-8ba4-5c0c560c593b	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2
21deceae-dad6-4037-a5bf-d5ec328e76b9	2025-12-09 17:37:46.860705	3a5b8514-000e-4e80-b882-f1e9d25670e2	New submission for job Developer has been created.	288ed055-3cac-4d28-a61c-654beb6a48f7	candidate-user-id
07c61953-a114-4faf-b692-ec02a974b9ae	2025-12-09 17:44:03.85519	a183c1b4-7589-4678-89be-1492cf852cf5	New submission for job Developer has been created.	31fe69da-5ffd-4658-80fd-f5d62173f9ad	candidate-user-id
f52fe6bb-23e7-4427-a5c6-bbaa1d0dfa3d	2025-12-09 17:44:03.936358	e4228634-1da3-419a-a45d-4690caae2ae5	New submission for job Developer has been created.	316cc219-a1f0-4d84-bb55-f8ad220c4e3d	candidate-user-id
d367cac7-a5f1-460a-9ff9-ce47fd14c4fe	2025-12-09 17:44:03.991817	7eb873bb-42a3-4ab9-b336-fa67ba70a06a	New submission for job Developer has been created.	503a4ce5-c785-4a10-b9b8-9ae47454bffa	candidate-user-id
470d642d-a3c6-42d0-8492-fbf5b12317a0	2025-12-09 17:44:04.039683	eab3d8bf-40d8-4789-a8b8-b3a9fd7fedaa	New submission for job Developer has been created.	26ecfa5c-424b-4200-bd33-63582bd93394	candidate-user-id
1e3cdca1-57c4-4e6a-85a9-080025a46d6e	2025-12-09 17:47:33.047896	\N	You have received a job offer from Test Company	\N	candidate-user-id
873156ef-79a1-42d8-ad43-45c9e2e0fd96	2025-12-09 17:47:33.152507	\N	You have received a job offer from Test Company	\N	candidate-user-id
a7197932-23d8-4636-9574-e2cf35f009ab	2025-12-09 17:47:33.182578	\N	You have received a job offer from Test Company	\N	candidate-user-id
18a1e9b8-5960-455b-9426-2361a0ab6401	2025-12-09 17:47:33.402699	\N	You have received a job offer from Test Company	\N	candidate-user-id
2a051b34-b569-4c9a-8589-ffb4a25cd670	2025-12-09 17:47:33.914091	\N	You have received a job offer from Test Company	\N	candidate-user-id
0b818aac-a481-4181-9bbc-3c21f4abb0d8	2025-12-09 17:47:34.420666	\N	You have received a job offer from Test Company	\N	candidate-user-id
594f061a-2758-48a4-828f-21414c74493e	2025-12-09 17:47:34.935762	\N	You have received a job offer from Test Company	\N	candidate-user-id
31e234fc-4584-4ec0-a8b6-ee9aca8eff57	2025-12-09 17:47:35.450962	\N	You have received a job offer from Test Company	\N	candidate-user-id
01c59912-99a0-4f17-9e9f-f9d11df86df2	2025-12-09 17:47:35.960667	\N	You have received a job offer from Test Company	\N	candidate-user-id
139c0c72-34f3-45a4-a190-6931976521bd	2025-12-09 17:47:36.475133	\N	You have received a job offer from Test Company	\N	candidate-user-id
460768b2-dd24-4002-aaa8-398d0c9ef55f	2025-12-09 17:47:36.988772	\N	You have received a job offer from Test Company	\N	candidate-user-id
e744b388-202c-406d-af57-a5a9e83ddd84	2025-12-09 17:47:37.498913	\N	You have received a job offer from Test Company	\N	candidate-user-id
9a27fb0d-fb5e-4c53-b6da-02ab8ec03ce0	2025-12-09 17:47:38.026471	\N	You have received a job offer from Test Company	\N	candidate-user-id
59551fac-ea85-47e1-bf40-57e9687e3ed9	2025-12-09 17:47:38.538428	\N	You have received a job offer from Test Company	\N	candidate-user-id
30b52cf2-ff98-49ce-95f1-8baf24374253	2025-12-09 17:47:39.044823	\N	You have received a job offer from Test Company	\N	candidate-user-id
67b0a65c-f0ba-45f3-b641-ec060e3aa457	2025-12-09 17:47:39.555243	\N	You have received a job offer from Test Company	\N	candidate-user-id
24df2e1d-3ceb-4679-a496-1f5b96aa33ee	2025-12-09 17:47:40.05785	\N	You have received a job offer from Test Company	\N	candidate-user-id
b2f65b22-5554-429e-a0b1-e0ded9d1d3c6	2025-12-09 17:47:40.568894	\N	You have received a job offer from Test Company	\N	candidate-user-id
009f2288-eea2-47cd-a832-a3fb3d189061	2025-12-09 17:47:41.078047	\N	You have received a job offer from Test Company	\N	candidate-user-id
55882d21-907c-40e7-9418-d2cfb8796b68	2025-12-09 17:47:41.589067	\N	You have received a job offer from Test Company	\N	candidate-user-id
0a6a2051-d671-402c-9a8a-2f2fc11f57bf	2025-12-09 17:47:42.0995	\N	You have received a job offer from Test Company	\N	candidate-user-id
c4000b0c-5ed6-498a-8a19-faa9ffadf3b9	2025-12-09 17:47:42.60707	\N	You have received a job offer from Test Company	\N	candidate-user-id
ab55ef2d-c0b3-4ae7-843e-cb57baf794dc	2025-12-09 17:47:43.116565	\N	You have received a job offer from Test Company	\N	candidate-user-id
09b211c9-ef32-4222-adaf-77589cce3b02	2025-12-09 17:47:43.624563	\N	You have received a job offer from Test Company	\N	candidate-user-id
e428cc65-49ed-40d4-a46f-a8c9d35cdcd0	2025-12-09 17:47:44.13202	\N	You have received a job offer from Test Company	\N	candidate-user-id
06e31f0c-8e5d-48d3-be14-750dfc581384	2025-12-09 17:47:44.639373	\N	You have received a job offer from Test Company	\N	candidate-user-id
476f446b-c8ac-455a-96fa-af6864ecb70c	2025-12-09 17:47:45.144245	\N	You have received a job offer from Test Company	\N	candidate-user-id
f29578c3-94d1-4098-b3be-79e4cc150057	2025-12-09 17:47:45.658642	\N	You have received a job offer from Test Company	\N	candidate-user-id
a9950271-4a7c-4672-a025-7276cb7774f8	2025-12-09 17:47:46.192841	\N	You have received a job offer from Test Company	\N	candidate-user-id
9df0362d-0aa8-4d5a-835a-3815a36b3b8c	2025-12-09 17:47:46.702941	\N	You have received a job offer from Test Company	\N	candidate-user-id
ebd548b6-9a65-4edb-9152-d3e7bbbf4639	2025-12-09 17:47:47.213026	\N	You have received a job offer from Test Company	\N	candidate-user-id
2b91d553-e252-4fc7-8a76-62a04e3870d5	2025-12-09 17:47:47.725791	\N	You have received a job offer from Test Company	\N	candidate-user-id
b4cf957b-4a52-46e6-8a2f-8e6145783c54	2025-12-09 17:47:48.235421	\N	You have received a job offer from Test Company	\N	candidate-user-id
2e132e5a-813f-4fc3-8b42-525b98661712	2025-12-09 17:47:48.749053	\N	You have received a job offer from Test Company	\N	candidate-user-id
87732d14-a3b4-41be-9311-0060e2ec059c	2025-12-09 17:47:49.258095	\N	You have received a job offer from Test Company	\N	candidate-user-id
96c46099-bc9a-4f20-81a8-d248171b3380	2025-12-09 17:47:49.773559	\N	You have received a job offer from Test Company	\N	candidate-user-id
a71a8368-5b0c-4476-b506-7c02115c4bcb	2025-12-09 17:47:50.284348	\N	You have received a job offer from Test Company	\N	candidate-user-id
5145405c-0c51-42cc-b1cc-aaa76d572203	2025-12-09 17:47:50.81356	\N	You have received a job offer from Test Company	\N	candidate-user-id
a29157dd-1610-4f13-ae76-21c8a63e98ef	2025-12-09 17:47:51.348796	\N	You have received a job offer from Test Company	\N	candidate-user-id
6b4fcdbb-47e7-4b74-a562-2c80f5c5311e	2025-12-09 17:47:51.869111	\N	You have received a job offer from Test Company	\N	candidate-user-id
257e6d00-9988-4ad6-9b7b-74ae23346e2d	2025-12-09 17:52:32.331703	\N	You have received a job offer from Test Company	\N	candidate-user-id
8b0f3665-a1c1-43db-9e8d-bc3369890efd	2025-12-09 17:52:32.387951	\N	You have received a job offer from Test Company	\N	candidate-user-id
ceb97805-5da8-4688-954b-f037cb953e1a	2025-12-09 17:52:32.433298	\N	You have received a job offer from Test Company	\N	candidate-user-id
a06c7309-59e2-4ce1-805d-4c215ca09770	2025-12-09 17:52:32.939804	\N	You have received a job offer from Test Company	\N	candidate-user-id
408dc20a-ba45-4085-ae79-20a554154570	2025-12-09 17:52:33.473811	\N	You have received a job offer from Test Company	\N	candidate-user-id
020178a1-3848-4b3f-b950-9de2aada2f83	2025-12-09 17:52:33.962947	\N	You have received a job offer from Test Company	\N	candidate-user-id
cba7220f-c2f8-48d0-b48d-e88c43e7d7da	2025-12-09 17:52:34.483227	\N	You have received a job offer from Test Company	\N	candidate-user-id
ab04f427-c4b4-46be-b571-1fc5b2b27d5d	2025-12-09 17:52:35.000554	\N	You have received a job offer from Test Company	\N	candidate-user-id
ef8c4bd2-1fe8-443b-9dd6-759efb064f27	2025-12-09 17:52:35.520728	\N	You have received a job offer from Test Company	\N	candidate-user-id
ddd1a7d2-d6ff-4f1d-bac0-e46b57b96761	2025-12-09 17:52:36.035502	\N	You have received a job offer from Test Company	\N	candidate-user-id
9f9f1e34-18a7-44f0-b971-6284ddd8a758	2025-12-09 17:52:36.557549	\N	You have received a job offer from Test Company	\N	candidate-user-id
021fae7d-ef76-427c-9be8-34ef4891430f	2025-12-09 17:52:37.092002	\N	You have received a job offer from Test Company	\N	candidate-user-id
008928e0-5e2a-4d45-b2b0-67b77b6767cf	2025-12-09 17:52:37.611505	\N	You have received a job offer from Test Company	\N	candidate-user-id
a365de31-e0d8-43ae-9af3-24189ebfc061	2025-12-09 17:52:38.134389	\N	You have received a job offer from Test Company	\N	candidate-user-id
63c044d7-63e8-4db7-b579-4d59c38d5874	2025-12-09 17:52:38.702478	\N	You have received a job offer from Test Company	\N	candidate-user-id
0554798f-b96f-452e-8d0a-a78d39ac2cda	2025-12-09 17:52:39.217604	\N	You have received a job offer from Test Company	\N	candidate-user-id
ddb79d81-6d06-4ee7-ade5-875de95e20f4	2025-12-09 17:52:39.73717	\N	You have received a job offer from Test Company	\N	candidate-user-id
174cdac9-9d1d-400d-a0b9-75736c45ac65	2025-12-09 17:52:40.268473	\N	You have received a job offer from Test Company	\N	candidate-user-id
4efffc77-7122-4d6f-91d0-ca9f183653d2	2025-12-09 17:52:40.782677	\N	You have received a job offer from Test Company	\N	candidate-user-id
a67386e9-7abc-48c6-8d1e-c027f979e6f7	2025-12-09 17:52:41.311527	\N	You have received a job offer from Test Company	\N	candidate-user-id
199eaa87-9b8d-40ee-b0d1-ca9f00c14f04	2025-12-09 17:52:41.82373	\N	You have received a job offer from Test Company	\N	candidate-user-id
a48b666d-b42f-45c6-9af0-2fb337031e5c	2025-12-09 17:52:42.345134	\N	You have received a job offer from Test Company	\N	candidate-user-id
892e9b10-eb42-46a3-b5d6-a8735f0c8f27	2025-12-09 17:52:42.858153	\N	You have received a job offer from Test Company	\N	candidate-user-id
52307bda-2c81-463c-83b2-b0d1d72b9434	2025-12-09 17:52:43.381986	\N	You have received a job offer from Test Company	\N	candidate-user-id
0abbc38a-2f0e-48d7-a05d-f20316cceed6	2025-12-09 17:52:43.896488	\N	You have received a job offer from Test Company	\N	candidate-user-id
316d47f5-cba5-40f4-9d30-95a56ba1d650	2025-12-09 17:52:44.427496	\N	You have received a job offer from Test Company	\N	candidate-user-id
845ae783-bdb4-473b-a9e2-dfcfc7c1dacc	2025-12-09 17:52:44.947928	\N	You have received a job offer from Test Company	\N	candidate-user-id
b4ae79b8-35ed-4248-a663-c1cf91d087c5	2025-12-09 17:52:45.472665	\N	You have received a job offer from Test Company	\N	candidate-user-id
7831eb34-01b6-455a-8cf1-8e42f09fa660	2025-12-09 17:52:45.99146	\N	You have received a job offer from Test Company	\N	candidate-user-id
64799311-3f50-4e89-abcb-5fd8494c7afb	2025-12-09 17:52:46.507789	\N	You have received a job offer from Test Company	\N	candidate-user-id
c1411da7-22ad-4ecc-9fb6-cbae694f8064	2025-12-09 17:54:16.205072	\N	You have received a job offer from Test Company	\N	candidate-user-id
987cd06e-4157-4522-8837-c84d51fb2edd	2025-12-09 17:54:16.239196	\N	You have received a job offer from Test Company	\N	candidate-user-id
cb244e75-3320-4f56-a107-82bd7e07966e	2025-12-09 17:54:16.277532	\N	You have received a job offer from Test Company	\N	candidate-user-id
1bb3f381-0a3d-44f6-8a61-0d53ff1968ec	2025-12-09 17:54:16.787861	\N	You have received a job offer from Test Company	\N	candidate-user-id
80d52d64-18b3-41ab-b37f-6557ccaf2b9f	2025-12-09 17:54:17.3015	\N	You have received a job offer from Test Company	\N	candidate-user-id
d7dff32f-3b31-4eaa-ad8f-d7bef57c2dae	2025-12-09 17:54:17.826035	\N	You have received a job offer from Test Company	\N	candidate-user-id
1c38543d-1292-4d2a-9f45-b5f28c8d5eeb	2025-12-09 17:54:18.349161	\N	You have received a job offer from Test Company	\N	candidate-user-id
3b7587fe-7007-449c-a0bd-1ec715c5655c	2025-12-09 17:54:18.863974	\N	You have received a job offer from Test Company	\N	candidate-user-id
641b8046-dc11-4024-9e6b-797535d77934	2025-12-09 17:54:19.387627	\N	You have received a job offer from Test Company	\N	candidate-user-id
1efaa92f-6220-479e-a5ca-5b0d9b7f1457	2025-12-09 17:54:19.901992	\N	You have received a job offer from Test Company	\N	candidate-user-id
c9b61e5a-64af-4e87-8d5e-9aa3ba592d5e	2025-12-09 17:54:20.43504	\N	You have received a job offer from Test Company	\N	candidate-user-id
07c9582a-211a-4573-89fd-639f69e024e6	2025-12-09 17:54:20.946529	\N	You have received a job offer from Test Company	\N	candidate-user-id
a52cbafc-cb71-4543-85ea-a26ca5fe7802	2025-12-09 17:54:21.464995	\N	You have received a job offer from Test Company	\N	candidate-user-id
5b9de343-51a8-441b-8ce1-736fe2059011	2025-12-09 17:54:21.993792	\N	You have received a job offer from Test Company	\N	candidate-user-id
cc7effc1-f2eb-4981-9923-2aabd7b18710	2025-12-09 17:54:22.512786	\N	You have received a job offer from Test Company	\N	candidate-user-id
7a2dcfa1-43af-4d2f-973a-f3de79fd58e5	2025-12-09 17:54:23.028648	\N	You have received a job offer from Test Company	\N	candidate-user-id
f14329f4-a860-410b-b71c-dbd4e2fd8555	2025-12-09 17:54:23.550308	\N	You have received a job offer from Test Company	\N	candidate-user-id
d9977971-041d-4d56-8709-78272794b83f	2025-12-09 17:54:24.053525	\N	You have received a job offer from Test Company	\N	candidate-user-id
d2faf259-2598-43d2-a44c-c33e2f4ea1cf	2025-12-09 17:54:24.575117	\N	You have received a job offer from Test Company	\N	candidate-user-id
44b1fe3c-4570-4776-9e5d-c1d821ff93f5	2025-12-09 17:54:25.092802	\N	You have received a job offer from Test Company	\N	candidate-user-id
3018adff-7e88-4e58-945e-81f65e7fad14	2025-12-09 17:54:25.615314	\N	You have received a job offer from Test Company	\N	candidate-user-id
69710d8b-f653-4aa2-a259-8005134326af	2025-12-09 17:54:26.119211	\N	You have received a job offer from Test Company	\N	candidate-user-id
21958ed3-3af6-4eee-994c-992fcfebfac4	2025-12-09 17:54:26.638679	\N	You have received a job offer from Test Company	\N	candidate-user-id
c50d728f-c540-490d-b482-a32317154708	2025-12-09 17:54:27.155351	\N	You have received a job offer from Test Company	\N	candidate-user-id
77a96155-a201-45e0-b6e5-6b3b4d41d422	2025-12-09 17:54:27.670025	\N	You have received a job offer from Test Company	\N	candidate-user-id
8e5b8cea-785c-4ff6-9bc5-0cf249173d9c	2025-12-09 17:54:28.188374	\N	You have received a job offer from Test Company	\N	candidate-user-id
3fc1dde9-2399-42ce-810f-223fc307d354	2025-12-09 17:54:28.716426	\N	You have received a job offer from Test Company	\N	candidate-user-id
491dde66-5c17-4a0a-849e-ccf35aa7d4aa	2025-12-09 17:54:29.222619	\N	You have received a job offer from Test Company	\N	candidate-user-id
6494c2ad-468e-4ecd-9641-4199e3f2230d	2025-12-09 17:54:29.730644	\N	You have received a job offer from Test Company	\N	candidate-user-id
f8a7f605-d43d-4a23-b6da-70dd989e8212	2025-12-09 17:54:30.254906	\N	You have received a job offer from Test Company	\N	candidate-user-id
2f1209e4-de83-4422-bcbb-bfbea8f96291	2025-12-09 18:07:44.738599	\N	You have received a job offer from Test Company	\N	candidate-user-id
f842c9da-bf02-4319-b85d-7a87386993aa	2025-12-09 18:07:44.770633	\N	You have received a job offer from Test Company	\N	candidate-user-id
839f5baf-651b-4501-952a-3ad009a6380a	2025-12-09 18:07:44.788059	\N	You have received a job offer from Test Company	\N	candidate-user-id
8152ee33-04e6-44a4-a965-9d3c56c44f4e	2025-12-09 18:07:44.827708	\N	You have received a job offer from Test Company	\N	candidate-user-id
88099a2f-6579-4f71-8913-38e77510ca3d	2025-12-09 18:07:45.337091	\N	You have received a job offer from Test Company	\N	candidate-user-id
35d3e320-35d1-45a0-83cc-b08fd14a0b56	2025-12-09 18:07:45.85006	\N	You have received a job offer from Test Company	\N	candidate-user-id
6ab1ff57-e2a1-40c1-b9bc-94494c8155cf	2025-12-09 18:07:46.362838	\N	You have received a job offer from Test Company	\N	candidate-user-id
1b5a1122-66d9-4f9a-8369-7e15d3e53265	2025-12-09 18:07:46.89264	\N	You have received a job offer from Test Company	\N	candidate-user-id
940212cb-8e13-4ee7-9bc0-13b1dc096958	2025-12-09 18:07:47.413065	\N	You have received a job offer from Test Company	\N	candidate-user-id
b2503ee7-696a-4700-9b2c-2ec0d843950e	2025-12-09 18:07:47.925827	\N	You have received a job offer from Test Company	\N	candidate-user-id
8da4c85c-3669-4c42-a979-8361bde6625e	2025-12-09 18:07:48.433367	\N	You have received a job offer from Test Company	\N	candidate-user-id
e625e765-16a7-4ef8-b925-5fa2f57eb3f9	2025-12-09 18:07:48.944741	\N	You have received a job offer from Test Company	\N	candidate-user-id
5e5b08f8-ba54-4b93-93ad-45c625d9d8d8	2025-12-09 18:07:49.460082	\N	You have received a job offer from Test Company	\N	candidate-user-id
b66a956d-d739-4cc9-b018-a6427dda6cce	2025-12-09 18:07:49.970118	\N	You have received a job offer from Test Company	\N	candidate-user-id
0b659523-7475-498e-a6e7-5a359fe2b98f	2025-12-09 18:07:50.493199	\N	You have received a job offer from Test Company	\N	candidate-user-id
b9e2b171-1d69-4e65-aa0e-fe64caaab14b	2025-12-09 18:07:50.994859	\N	You have received a job offer from Test Company	\N	candidate-user-id
8eaf49bc-5b66-49f3-a5b5-95fe7ee60ad5	2025-12-09 18:07:51.516898	\N	You have received a job offer from Test Company	\N	candidate-user-id
2bdde089-1190-4995-9f18-6c763fa15bed	2025-12-09 18:07:52.038811	\N	You have received a job offer from Test Company	\N	candidate-user-id
f42337e9-b068-41a7-b0ea-529f06a3cc78	2025-12-09 18:07:52.557347	\N	You have received a job offer from Test Company	\N	candidate-user-id
65c4d606-b340-442c-b520-a0ebfbf6104a	2025-12-09 18:07:53.068121	\N	You have received a job offer from Test Company	\N	candidate-user-id
e4f4c576-87af-449d-9f55-1efe76bb9053	2025-12-09 18:07:53.583359	\N	You have received a job offer from Test Company	\N	candidate-user-id
049d51ac-67d8-4155-9dff-2313c2e62fc8	2025-12-09 18:07:54.110434	\N	You have received a job offer from Test Company	\N	candidate-user-id
6742c968-3179-4546-902e-1de1d28fd0b2	2025-12-09 18:07:54.630982	\N	You have received a job offer from Test Company	\N	candidate-user-id
87c7f91f-bcd2-4133-a927-b7ea99b9eea7	2025-12-09 18:07:55.159615	\N	You have received a job offer from Test Company	\N	candidate-user-id
8b942200-8a46-447b-b858-385326d97b6a	2025-12-09 18:07:55.66649	\N	You have received a job offer from Test Company	\N	candidate-user-id
bf7bf664-1a2d-4034-af11-813b619e21b7	2025-12-09 18:07:56.186163	\N	You have received a job offer from Test Company	\N	candidate-user-id
baf6065b-63f9-4beb-adb5-0821146f3738	2025-12-09 18:07:56.695588	\N	You have received a job offer from Test Company	\N	candidate-user-id
9fc08752-8dd4-4ddd-86a0-a8a8800b82ab	2025-12-09 18:07:57.220929	\N	You have received a job offer from Test Company	\N	candidate-user-id
bda3bb37-f7fd-4e58-a705-8da9688e836d	2025-12-09 18:07:57.732228	\N	You have received a job offer from Test Company	\N	candidate-user-id
c647ebf9-9f0f-4d2c-b560-959ff657d6ce	2025-12-09 18:07:58.25808	\N	You have received a job offer from Test Company	\N	candidate-user-id
aa0074c0-f887-4946-9207-0929e42b39ab	2025-12-09 18:07:58.782083	\N	You have received a job offer from Test Company	\N	candidate-user-id
36ec35e7-8bed-4830-b8ab-6e542dbd816a	2025-12-09 18:07:59.298566	\N	You have received a job offer from Test Company	\N	candidate-user-id
081fc46b-fefd-4057-b560-3840a2bdde82	2025-12-09 18:07:59.823153	\N	You have received a job offer from Test Company	\N	candidate-user-id
2428eb49-d0ec-46fc-90c2-9b3ca9badc6d	2025-12-09 18:08:00.341128	\N	You have received a job offer from Test Company	\N	candidate-user-id
c3b0b1fa-ca0f-4aed-9355-b9c2785310b3	2025-12-09 18:08:00.861838	\N	You have received a job offer from Test Company	\N	candidate-user-id
5044c130-080e-4ce4-a9eb-49c669be0c31	2025-12-09 18:08:01.380713	\N	You have received a job offer from Test Company	\N	candidate-user-id
19b0e79d-3aaa-4ca0-8cf8-0437d2dc5471	2025-12-09 18:08:01.90764	\N	You have received a job offer from Test Company	\N	candidate-user-id
cffd4304-1b6f-498b-884b-fe4c2c3fbfcb	2025-12-09 18:08:02.423294	\N	You have received a job offer from Test Company	\N	candidate-user-id
db7adcb2-d839-4e55-973b-a2f13509a212	2025-12-09 18:08:02.933158	\N	You have received a job offer from Test Company	\N	candidate-user-id
a43fd23c-cc28-44e7-8529-89487b9e40d6	2025-12-09 18:08:03.444108	\N	You have received a job offer from Test Company	\N	candidate-user-id
44723fa0-6eb7-4d03-a469-a2ddcf0ba799	2025-12-09 18:12:27.156716	\N	You have received a job offer from Test Company	\N	candidate-user-id
308b978b-3ac5-4484-a7c9-d8ffdefcc6fd	2025-12-09 18:12:27.182219	\N	You have received a job offer from Test Company	\N	candidate-user-id
926bf665-1651-42f9-b510-e5e80fd4557d	2025-12-09 18:12:27.199267	\N	You have received a job offer from Test Company	\N	candidate-user-id
458b8d52-183d-4ed1-8091-4167555ce98a	2025-12-09 18:12:27.251339	\N	You have received a job offer from Test Company	\N	candidate-user-id
4756d44b-f0c7-441f-bdcf-1ea45e60c489	2025-12-09 18:12:27.758606	\N	You have received a job offer from Test Company	\N	candidate-user-id
79bb317a-d8de-4eef-a133-4c07fa1783c7	2025-12-09 18:12:28.273456	\N	You have received a job offer from Test Company	\N	candidate-user-id
c9beac85-6562-4d9e-8426-91537dece4c8	2025-12-09 18:12:28.779825	\N	You have received a job offer from Test Company	\N	candidate-user-id
66e6702a-7286-434e-88b9-40baf1454749	2025-12-09 18:12:29.298262	\N	You have received a job offer from Test Company	\N	candidate-user-id
5762a42d-3a04-4755-8628-b6ea5c5e0ae6	2025-12-09 18:12:29.808237	\N	You have received a job offer from Test Company	\N	candidate-user-id
512f34dd-4598-405e-84fa-03d985e6d4d7	2025-12-09 18:12:30.325792	\N	You have received a job offer from Test Company	\N	candidate-user-id
673463a5-1366-496c-8537-7ec0c4402dd9	2025-12-09 18:12:30.838807	\N	You have received a job offer from Test Company	\N	candidate-user-id
6671fd4d-dbff-46c9-bbbb-df06f8957434	2025-12-09 18:12:31.343102	\N	You have received a job offer from Test Company	\N	candidate-user-id
dd42ce6f-ebdb-424a-a233-a69976c17450	2025-12-09 18:12:31.850613	\N	You have received a job offer from Test Company	\N	candidate-user-id
68fcb01e-f24c-4f6e-89d3-12aba59937aa	2025-12-09 18:12:32.378375	\N	You have received a job offer from Test Company	\N	candidate-user-id
427ec585-1f85-441e-85d5-aed5f58dc956	2025-12-09 18:12:32.881097	\N	You have received a job offer from Test Company	\N	candidate-user-id
7b4b5c2a-98e1-40fd-a33d-45fc538eb017	2025-12-09 18:12:33.416105	\N	You have received a job offer from Test Company	\N	candidate-user-id
5213c193-c5b3-4dca-ad92-636708a68fcd	2025-12-09 18:12:33.940327	\N	You have received a job offer from Test Company	\N	candidate-user-id
6a8aa1f9-39e8-4693-b8b0-b04ce09a18d5	2025-12-09 18:12:34.472584	\N	You have received a job offer from Test Company	\N	candidate-user-id
416f22fc-4f72-4c55-8dad-0fad47874103	2025-12-09 18:12:34.984003	\N	You have received a job offer from Test Company	\N	candidate-user-id
474efaab-4545-407b-8c8d-1da84e316730	2025-12-09 18:12:35.506841	\N	You have received a job offer from Test Company	\N	candidate-user-id
7a39e8b5-10f2-4974-912c-9f8b869178ea	2025-12-09 18:12:36.013433	\N	You have received a job offer from Test Company	\N	candidate-user-id
2a62d06d-1fcb-454d-a6eb-8ac39958ccdc	2025-12-09 18:12:36.54254	\N	You have received a job offer from Test Company	\N	candidate-user-id
f33d34d2-43cb-4b91-afd4-a7e335d045cd	2025-12-09 18:12:37.080332	\N	You have received a job offer from Test Company	\N	candidate-user-id
11e70967-33b2-458b-8f7c-45cb11919db9	2025-12-09 18:12:37.585263	\N	You have received a job offer from Test Company	\N	candidate-user-id
b1feac34-f05d-46db-a153-d06c39559e20	2025-12-09 18:12:38.103166	\N	You have received a job offer from Test Company	\N	candidate-user-id
4165d7ac-731d-4d4c-a0e6-d19c83724e64	2025-12-09 18:12:38.613087	\N	You have received a job offer from Test Company	\N	candidate-user-id
11e2976b-d259-47f4-a5cb-0c25864281d6	2025-12-09 18:12:39.146297	\N	You have received a job offer from Test Company	\N	candidate-user-id
2dc215de-dd72-4430-93f1-921b320f00c7	2025-12-09 18:12:39.672661	\N	You have received a job offer from Test Company	\N	candidate-user-id
e412a3f4-3cfd-479c-b5b4-2020b1288413	2025-12-09 18:12:40.193232	\N	You have received a job offer from Test Company	\N	candidate-user-id
bb7bdbfe-91fe-4d87-b7f2-24206618c8bc	2025-12-09 18:12:40.705285	\N	You have received a job offer from Test Company	\N	candidate-user-id
84331465-b3c4-450f-9487-1125dd518c5d	2025-12-09 18:12:41.236656	\N	You have received a job offer from Test Company	\N	candidate-user-id
e8270f17-8a10-4d79-a9e4-343ac533c793	2025-12-09 18:12:41.760357	\N	You have received a job offer from Test Company	\N	candidate-user-id
f2c0034f-43c2-448c-8644-72b204766966	2025-12-09 18:12:42.279165	\N	You have received a job offer from Test Company	\N	candidate-user-id
5573cacd-1d87-44e7-bab7-c8668e583699	2025-12-09 18:12:42.79809	\N	You have received a job offer from Test Company	\N	candidate-user-id
592b654c-91d0-4331-895c-568e185ed3b2	2025-12-09 18:12:43.303623	\N	You have received a job offer from Test Company	\N	candidate-user-id
b235a4f8-3dce-42bc-9ed1-3a1feaec2e0a	2025-12-09 18:12:43.825174	\N	You have received a job offer from Test Company	\N	candidate-user-id
84fd1fe3-b2cd-446e-be72-6e27a1bec014	2025-12-09 18:12:44.353669	\N	You have received a job offer from Test Company	\N	candidate-user-id
36caa5f4-d3ed-493c-bd79-641fe465163d	2025-12-09 18:12:44.862193	\N	You have received a job offer from Test Company	\N	candidate-user-id
5adf3208-49d0-42c0-a98d-4f7126491015	2025-12-09 18:12:45.386647	\N	You have received a job offer from Test Company	\N	candidate-user-id
bd4a154e-84b0-43f4-83f5-0152bf30ea30	2025-12-09 18:12:45.899182	\N	You have received a job offer from Test Company	\N	candidate-user-id
df7612ed-e2aa-4021-826f-6c596d171944	2025-12-09 18:13:32.623825	\N	You have received a job offer from Test Company	\N	candidate-user-id
e2318837-a115-4aa3-82fb-6dce2c12f722	2025-12-09 18:13:32.646747	\N	You have received a job offer from Test Company	\N	candidate-user-id
b4eeb0a6-abfc-4257-afe0-137acfbc289e	2025-12-09 18:13:32.666171	\N	You have received a job offer from Test Company	\N	candidate-user-id
f7b06f8a-63bc-4bc3-bb38-edc669e97935	2025-12-09 18:13:32.688933	\N	You have received a job offer from Test Company	\N	candidate-user-id
546f5e1c-e563-4de1-a50a-859a8b7f74a2	2025-12-09 18:13:33.199242	\N	You have received a job offer from Test Company	\N	candidate-user-id
ed3d2fe9-48b0-422b-8e2c-74f47878d7af	2025-12-09 18:13:33.72533	\N	You have received a job offer from Test Company	\N	candidate-user-id
f31f0b5d-36d4-451f-b742-41954a4533ff	2025-12-09 18:13:34.249684	\N	You have received a job offer from Test Company	\N	candidate-user-id
bf80ca4b-6e44-4874-8d9a-c1af3cf47ab0	2025-12-09 18:13:34.771126	\N	You have received a job offer from Test Company	\N	candidate-user-id
b984a0b2-eb95-43c7-bf3d-21754364fd6d	2025-12-09 18:13:35.282676	\N	You have received a job offer from Test Company	\N	candidate-user-id
343ca655-8e7a-4474-8c22-b24482f58366	2025-12-09 18:13:35.78557	\N	You have received a job offer from Test Company	\N	candidate-user-id
67d6f5fd-870f-4345-ab22-4f2affe25f49	2025-12-09 18:13:36.296019	\N	You have received a job offer from Test Company	\N	candidate-user-id
8dc41739-c51d-4668-81be-7e95f92d472c	2025-12-09 18:13:36.811312	\N	You have received a job offer from Test Company	\N	candidate-user-id
9a5fb5d7-922b-4033-b8a4-14fe544f9675	2025-12-09 18:13:37.31958	\N	You have received a job offer from Test Company	\N	candidate-user-id
a9ae61b2-7ead-4ffa-aca5-8af8615738a1	2025-12-09 18:13:37.82999	\N	You have received a job offer from Test Company	\N	candidate-user-id
23b8b1e5-6148-4d7c-8fe7-f5701bbc3245	2025-12-09 18:13:38.33643	\N	You have received a job offer from Test Company	\N	candidate-user-id
7efa8b33-2b59-4f7b-8bf3-32a35d3ca2ac	2025-12-09 18:13:38.854165	\N	You have received a job offer from Test Company	\N	candidate-user-id
7882842e-a193-4d27-81ff-d9e9299e5a01	2025-12-09 18:13:39.367728	\N	You have received a job offer from Test Company	\N	candidate-user-id
39210d7a-460f-4cc1-8285-c00601044081	2025-12-09 18:13:39.88124	\N	You have received a job offer from Test Company	\N	candidate-user-id
e9da224c-13b6-4e86-b230-d90c156865cb	2025-12-09 18:13:40.400684	\N	You have received a job offer from Test Company	\N	candidate-user-id
6a055bc9-83ad-4ea9-8dbe-327fe836c30b	2025-12-09 18:13:40.913548	\N	You have received a job offer from Test Company	\N	candidate-user-id
47d292f6-d8c5-4e7d-a821-d739671f1084	2025-12-09 18:13:41.42205	\N	You have received a job offer from Test Company	\N	candidate-user-id
97af86d5-c1fe-4a30-9d13-7a0cc040f0ea	2025-12-09 18:13:41.938326	\N	You have received a job offer from Test Company	\N	candidate-user-id
cad707a2-45d8-4e60-a76c-1f15af10942c	2025-12-09 18:13:42.453953	\N	You have received a job offer from Test Company	\N	candidate-user-id
40847670-971b-43ef-868e-71707b11a3bc	2025-12-09 18:13:42.974809	\N	You have received a job offer from Test Company	\N	candidate-user-id
28dd09ab-ada2-4d89-9f70-cf72e102952d	2025-12-09 18:13:43.492559	\N	You have received a job offer from Test Company	\N	candidate-user-id
ebe565c9-e167-4c39-8243-de8c93adc777	2025-12-09 18:13:44.049702	\N	You have received a job offer from Test Company	\N	candidate-user-id
898f95e4-8f21-42ab-94c1-86c75e519a3f	2025-12-09 18:13:44.55936	\N	You have received a job offer from Test Company	\N	candidate-user-id
d5926ba7-a9b4-4b4e-9c09-1329b8d4d6c2	2025-12-09 18:13:45.069056	\N	You have received a job offer from Test Company	\N	candidate-user-id
6f3b7cae-de48-4967-826c-c92f2ab92193	2025-12-09 18:13:45.578254	\N	You have received a job offer from Test Company	\N	candidate-user-id
749f2765-8b7a-440d-9551-bfe55c9f0b87	2025-12-09 18:13:46.103289	\N	You have received a job offer from Test Company	\N	candidate-user-id
b91191f9-7197-4716-a010-25e298e156ee	2025-12-09 18:13:46.624111	\N	You have received a job offer from Test Company	\N	candidate-user-id
a71f064e-59ae-44f7-8872-e546775986ec	2025-12-09 18:13:47.139028	\N	You have received a job offer from Test Company	\N	candidate-user-id
fa7dd778-50a3-4c44-bc57-3a4b32f487b8	2025-12-09 18:13:47.655276	\N	You have received a job offer from Test Company	\N	candidate-user-id
7844fd40-4785-48b6-8a05-076d2e85ba06	2025-12-09 18:13:48.173525	\N	You have received a job offer from Test Company	\N	candidate-user-id
66f4473d-0d33-43d2-b2b3-d2a5598ebf4e	2025-12-09 18:13:48.688845	\N	You have received a job offer from Test Company	\N	candidate-user-id
665d9b79-cede-4e3c-8ef3-8b9142bfb287	2025-12-09 18:13:49.206306	\N	You have received a job offer from Test Company	\N	candidate-user-id
36c4ae8c-089f-4216-a13e-d5a90a28c87d	2025-12-09 18:13:49.715984	\N	You have received a job offer from Test Company	\N	candidate-user-id
bea8cc2a-403b-46b7-b16c-094818a7264b	2025-12-09 18:13:50.262196	\N	You have received a job offer from Test Company	\N	candidate-user-id
ef0c2a16-7f8f-4963-b924-5477647b9c34	2025-12-09 18:13:50.785103	\N	You have received a job offer from Test Company	\N	candidate-user-id
642d99d5-609b-4e61-9776-994310d4b9f0	2025-12-09 18:13:51.309515	\N	You have received a job offer from Test Company	\N	candidate-user-id
67ba3e87-38cd-4fd9-ace6-8575653d4d22	2025-12-09 18:16:30.586879	\N	You have received a job offer from Test Company	\N	candidate-user-id
8133e97f-fd6f-4d3d-82f0-017110d5c439	2025-12-09 18:16:30.624515	\N	You have received a job offer from Test Company	\N	candidate-user-id
854c946b-c3ea-47ea-8752-e89ca4797877	2025-12-09 18:16:30.645552	\N	You have received a job offer from Test Company	\N	candidate-user-id
e599e537-ad1c-4c1b-b576-a95560bcf736	2025-12-09 18:16:30.674211	\N	You have received a job offer from Test Company	\N	candidate-user-id
8afb220b-2c10-4d85-9405-5836cc74941e	2025-12-09 18:16:31.189922	\N	You have received a job offer from Test Company	\N	candidate-user-id
aa8269f1-dc20-4181-8629-73606ec3da5a	2025-12-09 18:16:31.711882	\N	You have received a job offer from Test Company	\N	candidate-user-id
9c963238-4064-4361-9a16-bd427217a9e2	2025-12-09 18:16:32.223967	\N	You have received a job offer from Test Company	\N	candidate-user-id
031aed81-943b-4c24-a1f3-15df8795cd40	2025-12-09 18:16:32.729964	\N	You have received a job offer from Test Company	\N	candidate-user-id
8c4ab72d-a6a7-42c2-8cac-b9862c44dc1c	2025-12-09 18:16:33.238088	\N	You have received a job offer from Test Company	\N	candidate-user-id
bd63e6df-5497-4915-8b77-24516572d617	2025-12-09 18:16:33.752442	\N	You have received a job offer from Test Company	\N	candidate-user-id
d15e4bec-90bf-4907-b480-2a6e004b551a	2025-12-09 18:16:34.263951	\N	You have received a job offer from Test Company	\N	candidate-user-id
bbe14100-8c72-409c-b544-71fe4c20cec9	2025-12-09 18:16:34.77664	\N	You have received a job offer from Test Company	\N	candidate-user-id
a217ac46-279a-4a3c-8552-d5fe08c03955	2025-12-09 18:16:35.285238	\N	You have received a job offer from Test Company	\N	candidate-user-id
e318dd4f-49cd-45cd-a5e5-9c9c4465308f	2025-12-09 18:16:35.791502	\N	You have received a job offer from Test Company	\N	candidate-user-id
7929709b-03b9-4f33-9d0e-1baf453de214	2025-12-09 18:16:36.303916	\N	You have received a job offer from Test Company	\N	candidate-user-id
3346d10c-2753-43b6-b45e-08467cf19d81	2025-12-09 18:16:36.812174	\N	You have received a job offer from Test Company	\N	candidate-user-id
cfbac841-8bdf-42dc-bcd8-0f7be3d35fd8	2025-12-09 18:16:37.32778	\N	You have received a job offer from Test Company	\N	candidate-user-id
01aa3e5f-7ec9-48bb-a906-221649b1bf41	2025-12-09 18:16:37.849991	\N	You have received a job offer from Test Company	\N	candidate-user-id
67510b42-8d66-46f4-81ee-235ba081ff0f	2025-12-09 18:16:38.355686	\N	You have received a job offer from Test Company	\N	candidate-user-id
1bedaff2-2406-40ae-a458-44405c8bda32	2025-12-09 18:16:38.886567	\N	You have received a job offer from Test Company	\N	candidate-user-id
216f46d6-b8a2-454e-856f-2d00a9519fe2	2025-12-09 18:16:39.406283	\N	You have received a job offer from Test Company	\N	candidate-user-id
11c9aba7-bd12-44d9-b6f3-1850e87da3b3	2025-12-09 18:16:39.917859	\N	You have received a job offer from Test Company	\N	candidate-user-id
f7bd32c6-b787-4568-ab41-d0201042855a	2025-12-09 18:16:40.438675	\N	You have received a job offer from Test Company	\N	candidate-user-id
35483df9-c59d-40aa-ba5a-d1fcc90cdbe9	2025-12-09 18:16:40.962173	\N	You have received a job offer from Test Company	\N	candidate-user-id
0d66144e-f8b8-455a-89d7-d6f928eccafe	2025-12-09 18:16:41.477883	\N	You have received a job offer from Test Company	\N	candidate-user-id
0bfac734-7b2f-4b89-a06d-23d782f0da14	2025-12-09 18:16:41.983471	\N	You have received a job offer from Test Company	\N	candidate-user-id
4346ca3d-f051-4e4a-a20f-8f5e306442d4	2025-12-09 18:16:42.493282	\N	You have received a job offer from Test Company	\N	candidate-user-id
887a29a4-7d83-4152-8318-56e7efb6e5a4	2025-12-09 18:16:43.008294	\N	You have received a job offer from Test Company	\N	candidate-user-id
a1dda03c-2cac-48fa-8e21-6d6e78db81da	2025-12-09 18:16:43.515906	\N	You have received a job offer from Test Company	\N	candidate-user-id
c9bfa820-1fa0-44cf-b0a8-81b1f6f1855f	2025-12-09 18:16:44.023418	\N	You have received a job offer from Test Company	\N	candidate-user-id
f76a0eae-130e-44c0-a204-a04d5c5342a7	2025-12-09 18:16:44.537367	\N	You have received a job offer from Test Company	\N	candidate-user-id
d58aa8a0-3b4e-47c4-8641-894e1943ab46	2025-12-09 18:16:45.042198	\N	You have received a job offer from Test Company	\N	candidate-user-id
417b1ba6-a6dc-4279-a397-35473e6c428f	2025-12-09 18:16:45.55624	\N	You have received a job offer from Test Company	\N	candidate-user-id
7a99adff-14ca-428d-9a42-26bd62a5c431	2025-12-09 18:16:46.063639	\N	You have received a job offer from Test Company	\N	candidate-user-id
1b155b86-8dae-443b-bfdb-0c6ea25de75f	2025-12-09 18:16:46.572857	\N	You have received a job offer from Test Company	\N	candidate-user-id
62ed35b4-8758-44fd-af0e-a478dc50be5b	2025-12-09 18:16:47.085465	\N	You have received a job offer from Test Company	\N	candidate-user-id
5975579c-f408-4283-8733-c1fccc5972a9	2025-12-09 18:16:47.591942	\N	You have received a job offer from Test Company	\N	candidate-user-id
d2a214b6-04dd-499c-939d-3614ae1499e1	2025-12-09 18:16:48.100161	\N	You have received a job offer from Test Company	\N	candidate-user-id
b5044315-fcc9-45d3-bc37-25d46b94aa3a	2025-12-09 18:16:48.608999	\N	You have received a job offer from Test Company	\N	candidate-user-id
816f3185-5dcb-4ee0-9360-195efc0dd9fd	2025-12-09 18:16:49.124329	\N	You have received a job offer from Test Company	\N	candidate-user-id
5929217e-efb4-49f8-9d1e-23a20d742076	2025-12-09 18:34:18.218436	\N	You have received a job offer from Test Company	\N	candidate-user-id
77d7d97c-50ec-4696-bc12-235e9e5a1d07	2025-12-09 18:34:18.246837	\N	You have received a job offer from Test Company	\N	candidate-user-id
dc4049ab-1d4a-4e78-a24c-23ea0f33080b	2025-12-09 18:34:18.273813	\N	You have received a job offer from Test Company	\N	candidate-user-id
4c18236d-b0b4-4c1d-888a-b32cca3b51b7	2025-12-09 18:34:18.299306	\N	You have received a job offer from Test Company	\N	candidate-user-id
765c1f3d-4fd2-450d-bb22-d4ee39ab8ff3	2025-12-09 18:34:18.816685	\N	You have received a job offer from Test Company	\N	candidate-user-id
8e91886f-c80d-4f44-98d4-b898ea260b92	2025-12-09 18:34:19.335877	\N	You have received a job offer from Test Company	\N	candidate-user-id
eb74bb2d-2ddf-4aab-8da7-1b5d62bafcd2	2025-12-09 18:34:19.854215	\N	You have received a job offer from Test Company	\N	candidate-user-id
b346a8c8-45b3-4d14-a04e-447800f7fa9c	2025-12-09 18:34:20.365554	\N	You have received a job offer from Test Company	\N	candidate-user-id
716dcec1-f99e-4f32-82d4-bd5425908ae2	2025-12-09 18:34:20.880864	\N	You have received a job offer from Test Company	\N	candidate-user-id
4cb1a2f4-442d-4dd0-b754-aab5c62d1b43	2025-12-09 18:34:21.399686	\N	You have received a job offer from Test Company	\N	candidate-user-id
e52d17b7-610e-42c2-beb3-71d8bafdbb02	2025-12-09 18:34:21.915398	\N	You have received a job offer from Test Company	\N	candidate-user-id
7e89b792-0709-4a41-a2c9-490dfef5b82e	2025-12-09 18:34:22.421134	\N	You have received a job offer from Test Company	\N	candidate-user-id
4e17db57-71b6-4c55-bf49-c11567530bfd	2025-12-09 18:34:22.940741	\N	You have received a job offer from Test Company	\N	candidate-user-id
eddae045-4530-4a6d-a01e-a91fc00c537a	2025-12-09 18:34:23.455935	\N	You have received a job offer from Test Company	\N	candidate-user-id
31068897-5d60-4595-a6ad-87e1876b8c80	2025-12-09 18:34:23.983994	\N	You have received a job offer from Test Company	\N	candidate-user-id
65663c24-caf1-4c77-afe6-0796476de6cf	2025-12-09 18:34:24.495314	\N	You have received a job offer from Test Company	\N	candidate-user-id
bdc876ad-d1fd-4730-bd0d-bf30f8fbf6d2	2025-12-09 18:34:25.012689	\N	You have received a job offer from Test Company	\N	candidate-user-id
50af5a73-47a5-43a4-a5dc-023d93810918	2025-12-09 18:34:25.519232	\N	You have received a job offer from Test Company	\N	candidate-user-id
e06ee799-b605-49ef-b0d7-a050aabac698	2025-12-09 18:34:26.039758	\N	You have received a job offer from Test Company	\N	candidate-user-id
e675cb86-01db-440c-8884-c809ac03ff15	2025-12-09 18:34:26.552312	\N	You have received a job offer from Test Company	\N	candidate-user-id
28e0973d-e91b-48b1-beb0-6d5017edab92	2025-12-09 18:34:27.072631	\N	You have received a job offer from Test Company	\N	candidate-user-id
c13aff49-97e0-4fd3-bec4-338cce3e7ed2	2025-12-09 18:34:27.584608	\N	You have received a job offer from Test Company	\N	candidate-user-id
d7973675-d4f4-4566-a8b7-b4187d170a8e	2025-12-09 18:34:28.096576	\N	You have received a job offer from Test Company	\N	candidate-user-id
68b48138-7dac-48ad-a1fe-45e87ccb21c3	2025-12-09 18:34:28.609032	\N	You have received a job offer from Test Company	\N	candidate-user-id
225bb2c6-5ea0-4edc-a7e9-df95214a03b4	2025-12-09 18:34:29.118041	\N	You have received a job offer from Test Company	\N	candidate-user-id
acb820aa-fa7d-4fc7-a739-a74dc61ccd9f	2025-12-09 18:34:29.632274	\N	You have received a job offer from Test Company	\N	candidate-user-id
2934791e-c3b8-4aad-92ce-6b2aa7706482	2025-12-09 18:34:30.142098	\N	You have received a job offer from Test Company	\N	candidate-user-id
66cb1f13-43c8-4a25-9df6-abbcfffe6df2	2025-12-09 18:34:30.653809	\N	You have received a job offer from Test Company	\N	candidate-user-id
236e9522-a800-47d0-ac3c-871499d000b2	2025-12-09 18:34:31.165325	\N	You have received a job offer from Test Company	\N	candidate-user-id
7a3fc201-4b1c-4ee2-935f-c802737e5cb0	2025-12-09 18:34:31.678643	\N	You have received a job offer from Test Company	\N	candidate-user-id
0530df5d-a398-44ec-a158-18568015bbcb	2025-12-09 18:34:32.208536	\N	You have received a job offer from Test Company	\N	candidate-user-id
ead48269-3c48-4953-99c0-4d2142627b42	2025-12-09 18:34:32.73721	\N	You have received a job offer from Test Company	\N	candidate-user-id
0aa3e3f5-a228-4909-bc61-d3ee146c3976	2025-12-09 18:34:33.253412	\N	You have received a job offer from Test Company	\N	candidate-user-id
44cf11a9-3e0b-4c35-8655-2f3a5b111ed5	2025-12-09 18:34:33.764959	\N	You have received a job offer from Test Company	\N	candidate-user-id
c0f09b7e-dabe-4249-9e47-2a7a3b5a4140	2025-12-09 18:34:34.276175	\N	You have received a job offer from Test Company	\N	candidate-user-id
c783c9c9-b062-4c13-a256-18b4a7ebe031	2025-12-09 18:34:34.786909	\N	You have received a job offer from Test Company	\N	candidate-user-id
3d298f0f-06e7-4e6b-96bd-77726d06ef57	2025-12-09 18:34:35.297287	\N	You have received a job offer from Test Company	\N	candidate-user-id
944b53c9-11b1-4a8e-b0fc-a335a8582cd6	2025-12-09 18:34:35.814692	\N	You have received a job offer from Test Company	\N	candidate-user-id
775e7f22-c3b3-480c-a022-fcecd93ee473	2025-12-09 18:34:36.324244	\N	You have received a job offer from Test Company	\N	candidate-user-id
5a2741a9-e831-44e3-ae05-7b7986987cbb	2025-12-09 18:34:36.856516	\N	You have received a job offer from Test Company	\N	candidate-user-id
49a1276f-2ba2-4dac-aed1-603bec495eb7	2025-12-11 17:32:40.426523	d34a2dd4-f06e-4d50-814c-d9cc4821a9e6	New submission for job Developer has been created.	ef2913b7-f7eb-4654-83f9-1eac29182853	candidate-user-id
f3301fb5-cade-48fc-9314-18adc4f5fe53	2025-12-11 17:32:40.82883	22a9dacd-3b58-431d-a79d-17597b902120	New submission for job Developer has been created.	d8100921-1a17-4b20-acd1-846f8d680415	candidate-user-id
483747fa-94c0-4ce9-af01-f4aa2f4e8f50	2025-12-11 17:32:40.874569	4c0ca08a-6e59-4dbd-ada2-974dddca9a56	New submission for job Developer has been created.	98040f2a-2130-4f0c-b409-1d175f3a226b	candidate-user-id
51dcf9fe-3c73-4134-80bd-383c33dce1ac	2025-12-11 17:32:40.931314	96a8a838-7a6e-4b9f-9e33-6a17225e2785	New submission for job Developer has been created.	5f724543-4b64-44ef-9277-43a398c77e81	candidate-user-id
52d5ddee-9e30-4a6e-9b43-bc8787e25d92	2025-12-11 17:32:48.241459	\N	You have received a job offer from Test Company	\N	candidate-user-id
f32fecaf-2d85-4891-9f7e-c99e07268acb	2025-12-11 17:32:48.301624	\N	You have received a job offer from Test Company	\N	candidate-user-id
b5611152-448d-4146-b070-6c08f2606e0a	2025-12-11 17:32:48.319145	\N	You have received a job offer from Test Company	\N	candidate-user-id
a01a5545-abfc-441d-81aa-a7ee8d3992f0	2025-12-11 17:32:48.831295	\N	You have received a job offer from Test Company	\N	candidate-user-id
95574b02-5d03-450d-8f9d-611f24c36909	2025-12-11 17:32:49.332737	\N	You have received a job offer from Test Company	\N	candidate-user-id
180c96ce-b681-4f5d-abc8-3725b208979e	2025-12-11 17:32:49.840403	\N	You have received a job offer from Test Company	\N	candidate-user-id
0d4748d5-5618-4086-89f8-d62296357b1d	2025-12-11 17:32:50.354382	\N	You have received a job offer from Test Company	\N	candidate-user-id
8949fcd2-6cc6-48f6-9c75-cde890371f3c	2025-12-11 17:32:50.856092	\N	You have received a job offer from Test Company	\N	candidate-user-id
2b304796-ed03-48bb-add6-42c8ea9515eb	2025-12-11 17:32:51.364433	\N	You have received a job offer from Test Company	\N	candidate-user-id
ac252bf0-6093-4134-ab32-9bae60058ec2	2025-12-11 17:32:51.870651	\N	You have received a job offer from Test Company	\N	candidate-user-id
18e580a8-081a-4782-b2d6-1ecf54cc63a9	2025-12-11 17:32:52.394564	\N	You have received a job offer from Test Company	\N	candidate-user-id
594cc365-013a-4a1a-89e8-937f4c46cb7d	2025-12-11 17:32:52.897398	\N	You have received a job offer from Test Company	\N	candidate-user-id
ac6a912e-5e23-46c5-89bf-349a5fb83c6a	2025-12-11 17:32:53.409494	\N	You have received a job offer from Test Company	\N	candidate-user-id
9ca0b307-db42-4d49-8ee7-fb9d65b816cf	2025-12-11 17:32:53.923539	\N	You have received a job offer from Test Company	\N	candidate-user-id
7603f19d-54c1-4b01-a6b3-6605510de61d	2025-12-11 17:32:54.437778	\N	You have received a job offer from Test Company	\N	candidate-user-id
b1f7a848-ec1a-42b4-916f-8523e40f7296	2025-12-11 17:32:54.942744	\N	You have received a job offer from Test Company	\N	candidate-user-id
cf782707-d327-4a88-9c6f-62f84987a0b7	2025-12-11 17:32:55.457697	\N	You have received a job offer from Test Company	\N	candidate-user-id
73dba58d-a2fe-42ff-820d-8be22ae56baf	2025-12-11 17:32:55.971324	\N	You have received a job offer from Test Company	\N	candidate-user-id
714edbd2-954c-4db5-95b0-d5e32e27eb48	2025-12-11 17:32:56.486753	\N	You have received a job offer from Test Company	\N	candidate-user-id
504325c2-3ea2-4785-90f0-421e0bde2746	2025-12-11 17:32:56.995127	\N	You have received a job offer from Test Company	\N	candidate-user-id
353a8e2f-a875-47dc-962b-2b3c717756dd	2025-12-11 17:32:57.514261	\N	You have received a job offer from Test Company	\N	candidate-user-id
bc00f1e4-891c-4382-8dc1-cde95e6decdc	2025-12-11 17:32:58.022585	\N	You have received a job offer from Test Company	\N	candidate-user-id
16258dcd-b9a5-4b81-a1c6-41f8cedd4256	2025-12-11 17:32:58.528342	\N	You have received a job offer from Test Company	\N	candidate-user-id
2e892664-3917-4f26-bd79-7004d41e0a32	2025-12-11 17:32:59.034452	\N	You have received a job offer from Test Company	\N	candidate-user-id
74ef77a6-75fc-45b0-a9be-9bbd02fd5a95	2025-12-11 17:32:59.552754	\N	You have received a job offer from Test Company	\N	candidate-user-id
99a656bb-e8f8-46eb-b448-aabf675c7574	2025-12-11 17:33:00.057297	\N	You have received a job offer from Test Company	\N	candidate-user-id
133b219f-9010-4c63-977e-b9064729f352	2025-12-11 17:33:00.573574	\N	You have received a job offer from Test Company	\N	candidate-user-id
e1049bbe-cd61-45b8-a108-e585b551f6b7	2025-12-11 17:33:01.078563	\N	You have received a job offer from Test Company	\N	candidate-user-id
0c1120ec-eaa4-42f2-ac33-cc20cc7201e8	2025-12-11 17:33:01.591843	\N	You have received a job offer from Test Company	\N	candidate-user-id
d0a70c77-af49-47df-b204-44fc52540cad	2025-12-11 17:33:02.103168	\N	You have received a job offer from Test Company	\N	candidate-user-id
d9bbee7a-63af-49b4-8f10-7fc1a223436f	2025-12-11 17:33:02.608412	\N	You have received a job offer from Test Company	\N	candidate-user-id
4e828962-1396-4eab-9481-ab209a7e7a02	2025-12-11 17:33:03.11747	\N	You have received a job offer from Test Company	\N	candidate-user-id
8df838ff-80fd-4a2b-abd1-ad0bb596d49f	2025-12-11 17:33:03.630615	\N	You have received a job offer from Test Company	\N	candidate-user-id
7b8a2b92-4847-4aa6-9b2a-8db5de6558e4	2025-12-11 17:33:04.146432	\N	You have received a job offer from Test Company	\N	candidate-user-id
bfc263ee-0735-451f-ad3b-eb2a476d45d6	2025-12-11 17:33:04.662983	\N	You have received a job offer from Test Company	\N	candidate-user-id
30c81421-a759-4b06-9ac9-9a7b147ce9ef	2025-12-11 17:33:05.172858	\N	You have received a job offer from Test Company	\N	candidate-user-id
39ebf611-b359-4f3f-a6d2-fd8eec638ce5	2025-12-11 17:33:05.692123	\N	You have received a job offer from Test Company	\N	candidate-user-id
e5aaeadc-62a4-46c0-8013-7129af6b9b1c	2025-12-11 17:33:06.190515	\N	You have received a job offer from Test Company	\N	candidate-user-id
d2148d04-0c6d-4bcb-b658-81313d7d366b	2025-12-11 17:33:06.701471	\N	You have received a job offer from Test Company	\N	candidate-user-id
e7cdd0e3-18e2-42ee-ba1d-b8f9a8331cfe	2025-12-11 17:33:07.215741	\N	You have received a job offer from Test Company	\N	candidate-user-id
0b08dfdb-9407-4a06-80c6-7dbec11fdc7c	2025-12-11 17:43:07.856244	67d713ac-33ac-4e09-bd02-059a0438a934	New submission for job Developer has been created.	58a63cd4-d98a-4652-9cbc-3e5aa9ba7881	candidate-user-id
8dc2b8b4-027e-40f9-997d-656b133ee687	2025-12-11 17:43:08.268654	3aa3f64c-ac44-4f71-b8d4-d1e9851ae100	New submission for job Developer has been created.	44ed2866-59fd-4106-9808-d2637a1bb3ac	candidate-user-id
d8088262-41a7-4ddd-84ac-36b98e8e43c6	2025-12-11 17:43:08.342685	daa2e836-f1c4-401d-9a56-e06d92168163	New submission for job Developer has been created.	ac90e7d4-8b1d-4fcc-a1fb-192563fb6d12	candidate-user-id
2d6e072a-4407-481f-bcf1-86c27b5f707d	2025-12-11 17:43:08.406702	cb2240e5-2776-4559-aa39-6e71df6451a3	New submission for job Developer has been created.	d6adf3dd-ebe7-41d8-8cc3-68bd4fc47f91	candidate-user-id
862a971e-c0b7-4f0f-ac47-65231473291e	2025-12-11 17:43:16.385471	\N	You have received a job offer from Test Company	\N	candidate-user-id
84ff5223-66fc-4f65-a5b5-d73760e15103	2025-12-11 17:43:16.42738	\N	You have received a job offer from Test Company	\N	candidate-user-id
f16d4e2c-ba80-4b6a-9cab-1e9bb09ccf06	2025-12-11 17:43:16.940554	\N	You have received a job offer from Test Company	\N	candidate-user-id
cb904eec-fc2c-48f2-90d3-44c36de46930	2025-12-11 17:43:17.448139	\N	You have received a job offer from Test Company	\N	candidate-user-id
0ad557cf-c764-4c1a-b844-230db6c905ea	2025-12-11 17:43:17.955843	\N	You have received a job offer from Test Company	\N	candidate-user-id
58abd00b-49bc-471a-8937-04cd2d8b501f	2025-12-11 17:43:18.461529	\N	You have received a job offer from Test Company	\N	candidate-user-id
386c96df-a74c-4402-ae2c-27a0309867ff	2025-12-11 17:43:18.970463	\N	You have received a job offer from Test Company	\N	candidate-user-id
d0de1fff-b06d-4ce5-8992-3112d483ed87	2025-12-11 17:43:19.495524	\N	You have received a job offer from Test Company	\N	candidate-user-id
a87f059b-056a-48cf-b6ec-42fd6d06717a	2025-12-11 17:43:19.999266	\N	You have received a job offer from Test Company	\N	candidate-user-id
15b72a96-af72-4b42-87a0-ee815b05e92e	2025-12-11 17:43:20.508562	\N	You have received a job offer from Test Company	\N	candidate-user-id
e3b239bb-6e54-46a2-9111-dc1e1c73cf46	2025-12-11 17:43:21.038058	\N	You have received a job offer from Test Company	\N	candidate-user-id
17111543-c24d-4900-bc89-557cabb2237e	2025-12-11 17:43:21.569712	\N	You have received a job offer from Test Company	\N	candidate-user-id
2db25ab0-1f96-4514-857b-ad98e2003671	2025-12-11 17:43:22.08278	\N	You have received a job offer from Test Company	\N	candidate-user-id
77926efd-d3b6-4118-9052-fe490f28dd7e	2025-12-11 17:43:22.599455	\N	You have received a job offer from Test Company	\N	candidate-user-id
b800940c-d6a2-4e6e-8ca2-273a2ecc99a4	2025-12-11 17:43:23.113224	\N	You have received a job offer from Test Company	\N	candidate-user-id
effe116f-2e9e-4c95-ad93-6b53a19b1a5e	2025-12-11 17:43:23.615993	\N	You have received a job offer from Test Company	\N	candidate-user-id
658598a7-89e8-4014-a579-40a70a66cbbd	2025-12-11 17:43:24.149788	\N	You have received a job offer from Test Company	\N	candidate-user-id
4fe61320-3594-4708-84b4-51006756d9f9	2025-12-11 17:43:24.659029	\N	You have received a job offer from Test Company	\N	candidate-user-id
3dc6bc77-7718-404f-a16b-ab00e47cd6c6	2025-12-11 17:43:25.167012	\N	You have received a job offer from Test Company	\N	candidate-user-id
193f02ab-18b1-4b48-bd48-90ce50b08d62	2025-12-11 17:43:25.676146	\N	You have received a job offer from Test Company	\N	candidate-user-id
bfd99988-7342-4be6-91db-1c5626e70f9b	2025-12-11 17:43:26.18144	\N	You have received a job offer from Test Company	\N	candidate-user-id
29c9f6c3-b766-480d-9042-3561c4461513	2025-12-11 17:43:26.693292	\N	You have received a job offer from Test Company	\N	candidate-user-id
717f78b6-a6a5-4878-a5c9-9102a08bb1db	2025-12-11 17:43:27.201046	\N	You have received a job offer from Test Company	\N	candidate-user-id
1ecee7ab-1d83-408f-90fa-ca9d96ea8634	2025-12-11 17:43:27.716789	\N	You have received a job offer from Test Company	\N	candidate-user-id
21f84b94-d0f4-4329-a0e1-84f1537a43ff	2025-12-11 17:43:28.222988	\N	You have received a job offer from Test Company	\N	candidate-user-id
49fbdb9f-415c-4fe0-8d6b-8555c98e9550	2025-12-11 17:43:28.732138	\N	You have received a job offer from Test Company	\N	candidate-user-id
292daac5-6369-40bf-a762-a48e7136690f	2025-12-11 17:43:29.238192	\N	You have received a job offer from Test Company	\N	candidate-user-id
a4e1635d-edf3-4a78-9bf6-50061e3a5f64	2025-12-11 17:43:29.747852	\N	You have received a job offer from Test Company	\N	candidate-user-id
9ccabc6a-3efd-4cdf-9973-94dadc6218e3	2025-12-11 17:43:30.255243	\N	You have received a job offer from Test Company	\N	candidate-user-id
d9f15d04-9b96-4659-82a7-7854e570833c	2025-12-11 17:43:30.771984	\N	You have received a job offer from Test Company	\N	candidate-user-id
04e60e97-520b-43ae-b835-e15805e917d2	2025-12-11 17:43:31.288524	\N	You have received a job offer from Test Company	\N	candidate-user-id
47d65666-7a18-4aa6-b640-a5df5b007adc	2025-12-11 17:43:31.796188	\N	You have received a job offer from Test Company	\N	candidate-user-id
bf80fd84-232d-43d6-81c1-14f3d5842ef8	2025-12-11 17:43:32.308494	\N	You have received a job offer from Test Company	\N	candidate-user-id
bc0cefe4-ba42-4a11-a8e3-f0d6724f88c7	2025-12-11 17:43:32.817282	\N	You have received a job offer from Test Company	\N	candidate-user-id
7b22d8e8-5cdb-47a6-9064-e763cb1c8f48	2025-12-11 17:43:33.324425	\N	You have received a job offer from Test Company	\N	candidate-user-id
9c06f4f5-2025-4cd1-be1f-87bbffc3ba8e	2025-12-11 17:43:33.831403	\N	You have received a job offer from Test Company	\N	candidate-user-id
379ae727-4bf6-474d-ae96-a0f237dae180	2025-12-11 17:43:34.341206	\N	You have received a job offer from Test Company	\N	candidate-user-id
229dddea-972e-462d-bc0c-a2cf323ce72e	2025-12-11 17:43:34.850044	\N	You have received a job offer from Test Company	\N	candidate-user-id
14072fa7-ca8f-41a7-85bd-bec82bd294fe	2025-12-11 17:43:35.362422	\N	You have received a job offer from Test Company	\N	candidate-user-id
0da3933f-861e-4184-b461-090f05ffc596	2025-12-11 17:43:35.93244	\N	You have received a job offer from Test Company	\N	candidate-user-id
24fa02d5-d36e-474f-877e-63fd9ebc4803	2025-12-11 17:43:41.540089	08f39d9d-cf56-4a3f-a827-8b7534c539b6	New submission for job Developer has been created.	ca369e2a-00a8-4abb-a91b-b98d3632dcee	candidate-user-id
78831c96-67db-4f94-a55d-9fef9ed32819	2025-12-11 17:43:41.680743	b1d26e4f-59b0-48dd-bcbe-fb27dc16c16c	New submission for job Developer has been created.	c38f3e0b-f94b-4aeb-813b-271fbf8d3921	candidate-user-id
2f2fe604-431d-40ed-81c8-c12069dc023c	2025-12-11 17:43:41.734251	a8501d8f-a925-4058-a6fa-80ebf2125053	New submission for job Developer has been created.	fc3a2dbb-c6c0-46f5-81fe-3f1b4769eac1	candidate-user-id
75af2e96-c666-4d49-aa2c-2174d7a8c053	2025-12-11 17:43:41.779978	231a6226-ddaa-4b75-afd2-acc2ab7569a5	New submission for job Developer has been created.	16e21dc2-1b71-44be-aaf8-6aba15f6c072	candidate-user-id
0331c241-045a-4ff4-9298-06d9ec891311	2025-12-11 17:43:50.59073	\N	You have received a job offer from Test Company	\N	candidate-user-id
0ebd0a78-eb67-454d-89c4-ead6528a75da	2025-12-11 17:43:50.620105	\N	You have received a job offer from Test Company	\N	candidate-user-id
72c4dd00-869c-4d14-8546-1b0e833fb23c	2025-12-11 17:43:51.128101	\N	You have received a job offer from Test Company	\N	candidate-user-id
0a309559-a586-40eb-a6b6-b3b5db765a6c	2025-12-11 17:43:51.635927	\N	You have received a job offer from Test Company	\N	candidate-user-id
64477999-6e16-4f9f-a8e6-ce5d4df6b8cb	2025-12-11 17:43:52.14592	\N	You have received a job offer from Test Company	\N	candidate-user-id
6d10073d-8e31-4b67-a153-61b7258e1845	2025-12-11 17:43:52.653196	\N	You have received a job offer from Test Company	\N	candidate-user-id
8c2ca144-461c-4ce9-806d-041a320f89a4	2025-12-11 17:43:53.168256	\N	You have received a job offer from Test Company	\N	candidate-user-id
3f55ad76-cb4a-414a-a597-c8e19f3e64ca	2025-12-11 17:43:53.686768	\N	You have received a job offer from Test Company	\N	candidate-user-id
5b509415-dcaa-4581-8981-60581a7054e7	2025-12-11 17:43:54.192551	\N	You have received a job offer from Test Company	\N	candidate-user-id
81ec2915-2844-4f31-b685-2a59476cf47f	2025-12-11 17:43:54.701731	\N	You have received a job offer from Test Company	\N	candidate-user-id
0d32f176-5382-4320-8d76-3557781b6a89	2025-12-11 17:43:55.212362	\N	You have received a job offer from Test Company	\N	candidate-user-id
3482728a-b048-402b-be03-232f7040e15f	2025-12-11 17:43:55.720319	\N	You have received a job offer from Test Company	\N	candidate-user-id
a9ee173c-6921-40f3-b2ac-0ecfca5b32eb	2025-12-11 17:43:56.228593	\N	You have received a job offer from Test Company	\N	candidate-user-id
40fff396-5f76-4c3a-96ed-bae5df49365a	2025-12-11 17:43:56.736979	\N	You have received a job offer from Test Company	\N	candidate-user-id
e63a299a-b16b-4521-a21c-7deda2bfc045	2025-12-11 17:43:57.243276	\N	You have received a job offer from Test Company	\N	candidate-user-id
b49be889-31a0-443e-a949-71dc304839ec	2025-12-11 17:43:57.75253	\N	You have received a job offer from Test Company	\N	candidate-user-id
40d7e29b-c9ec-48fc-a814-f7e5bc540132	2025-12-11 17:43:58.260448	\N	You have received a job offer from Test Company	\N	candidate-user-id
0425ab4e-3a4e-4e16-a47c-856e25197559	2025-12-11 17:43:58.77825	\N	You have received a job offer from Test Company	\N	candidate-user-id
f6780552-3b54-40c6-83ca-53eae6996c06	2025-12-11 17:43:59.290869	\N	You have received a job offer from Test Company	\N	candidate-user-id
b6860e36-7480-4db5-b571-728de6ba4ad1	2025-12-11 17:43:59.792807	\N	You have received a job offer from Test Company	\N	candidate-user-id
f2d79362-1d2d-4192-900a-9603ddafda6e	2025-12-11 17:44:00.299325	\N	You have received a job offer from Test Company	\N	candidate-user-id
235567fb-9397-4615-a86a-d52090194be9	2025-12-11 17:44:00.805443	\N	You have received a job offer from Test Company	\N	candidate-user-id
8c48fa44-dee9-41e7-a710-c8a99cb6007b	2025-12-11 17:44:01.314246	\N	You have received a job offer from Test Company	\N	candidate-user-id
0dae9f85-5369-4531-bdeb-ca1d9c7043f3	2025-12-11 17:44:01.82704	\N	You have received a job offer from Test Company	\N	candidate-user-id
87ab0a36-bd33-4be4-b23e-d08e5285bc9d	2025-12-11 17:44:02.341376	\N	You have received a job offer from Test Company	\N	candidate-user-id
374a6723-a88e-4135-a30a-c37dc13ca35b	2025-12-11 17:44:02.843356	\N	You have received a job offer from Test Company	\N	candidate-user-id
6c2127bf-a3a4-40c9-847e-3d0ce2733e1e	2025-12-11 17:44:03.357844	\N	You have received a job offer from Test Company	\N	candidate-user-id
50ddc1f9-4b22-42ce-83ac-03b1213efa65	2025-12-11 17:44:03.863092	\N	You have received a job offer from Test Company	\N	candidate-user-id
87e42bdb-85d6-44d3-9cef-0ef76d494e44	2025-12-11 17:44:04.38328	\N	You have received a job offer from Test Company	\N	candidate-user-id
85155597-115b-43dd-bbab-62be33fc2e38	2025-12-11 17:44:04.887793	\N	You have received a job offer from Test Company	\N	candidate-user-id
73bd218f-95b9-484f-ad2c-0b2eb1cc53aa	2025-12-11 17:44:05.401087	\N	You have received a job offer from Test Company	\N	candidate-user-id
b572da29-5ebe-4872-aed4-a9af0c481647	2025-12-11 17:44:05.920225	\N	You have received a job offer from Test Company	\N	candidate-user-id
6928125c-0468-4f85-9e58-dba6a2d55d6b	2025-12-11 17:44:06.437716	\N	You have received a job offer from Test Company	\N	candidate-user-id
41a380c1-1a6a-432b-9c6e-abe43b63bbaf	2025-12-11 17:44:06.941208	\N	You have received a job offer from Test Company	\N	candidate-user-id
0a1d45a6-dfc0-4c03-b436-cbc1ff9b3926	2025-12-11 17:44:07.46582	\N	You have received a job offer from Test Company	\N	candidate-user-id
c926b00e-cf50-4900-95e5-d46a8052d062	2025-12-11 17:44:07.986026	\N	You have received a job offer from Test Company	\N	candidate-user-id
905df5da-310b-4860-a231-edd932af869e	2025-12-11 17:44:08.497653	\N	You have received a job offer from Test Company	\N	candidate-user-id
8e287b37-66ea-48e2-ace4-3afafa5f0fc3	2025-12-11 17:44:09.014023	\N	You have received a job offer from Test Company	\N	candidate-user-id
d90477b8-c16b-44ad-9a4f-9b7a8308728d	2025-12-11 17:44:09.526506	\N	You have received a job offer from Test Company	\N	candidate-user-id
f4f2d64e-4266-4242-87e5-fb1b0e458adb	2025-12-11 17:44:10.031306	\N	You have received a job offer from Test Company	\N	candidate-user-id
07c7c959-9190-481c-b76c-69f7492efd40	2025-12-11 17:46:27.653987	371fa936-a3eb-4747-b989-0e995c198bba	New submission for job Developer has been created.	731b3337-1682-488f-a37f-fcdb3d785a89	candidate-user-id
d65824d3-6b4b-4660-8c2c-36422b8d49ff	2025-12-11 17:46:27.748368	924a1a3c-c523-4c90-8782-d488b0ea4c04	New submission for job Developer has been created.	dc8621ca-6996-45bc-a62b-cd28816b1fb7	candidate-user-id
d721bef4-ac93-40f7-add4-56b95b393b37	2025-12-11 17:46:28.055268	b8ca2615-ccd0-4245-abc0-32f436117807	New submission for job Developer has been created.	7abd3640-244f-4a77-8c04-67bd8802ac1a	candidate-user-id
6edab6c9-90a4-4fd4-9130-ef7d52bb944e	2025-12-11 17:46:28.117819	b17c7dc1-05c1-4afb-9fe4-1f6379a93b16	New submission for job Developer has been created.	785e9dcd-a794-4a61-8e9d-6cf23d6d715e	candidate-user-id
234721a5-6b03-4741-b13a-dc4f25ebcfcf	2025-12-11 17:46:35.979933	\N	You have received a job offer from Test Company	\N	candidate-user-id
c7fcd921-cbcd-4cd7-a0b8-f90d0c98d14f	2025-12-11 17:46:36.027633	\N	You have received a job offer from Test Company	\N	candidate-user-id
785314c4-ce7a-4616-8e24-36c519c9398c	2025-12-11 17:46:36.545462	\N	You have received a job offer from Test Company	\N	candidate-user-id
24960584-2e5d-4df8-b05b-ca01c4a6ae8c	2025-12-11 17:46:37.056952	\N	You have received a job offer from Test Company	\N	candidate-user-id
b799701f-a446-4332-bdbe-4581808e56f2	2025-12-11 17:46:37.562618	\N	You have received a job offer from Test Company	\N	candidate-user-id
f864cc0b-469e-4243-a9ad-e99bad9cee26	2025-12-11 17:46:38.064414	\N	You have received a job offer from Test Company	\N	candidate-user-id
8858ceba-cae2-47ef-975b-019fd3ee2894	2025-12-11 17:46:38.5712	\N	You have received a job offer from Test Company	\N	candidate-user-id
2e4765da-623d-4184-9671-43db5ac53db8	2025-12-11 17:46:39.078006	\N	You have received a job offer from Test Company	\N	candidate-user-id
febadb4b-5575-4371-80a9-7adf97d679eb	2025-12-11 17:46:39.591542	\N	You have received a job offer from Test Company	\N	candidate-user-id
06d4fccc-f42e-4239-865c-ce861f06a7a4	2025-12-11 17:46:40.106192	\N	You have received a job offer from Test Company	\N	candidate-user-id
ff1c0783-3b24-4d35-a8f4-f08da6091eb3	2025-12-11 17:46:40.608905	\N	You have received a job offer from Test Company	\N	candidate-user-id
a606e84f-7f87-48a6-ad88-cad36a7e050f	2025-12-11 17:46:41.124118	\N	You have received a job offer from Test Company	\N	candidate-user-id
b3988a33-00ca-4e8d-a769-9247ac62e1f8	2025-12-11 17:46:41.628209	\N	You have received a job offer from Test Company	\N	candidate-user-id
ab8b1e95-d6b6-4a1d-859f-2aeccced77e5	2025-12-11 17:46:42.145716	\N	You have received a job offer from Test Company	\N	candidate-user-id
fd4e453f-e34b-4043-a4d1-1676c7c6f8be	2025-12-11 17:46:42.650309	\N	You have received a job offer from Test Company	\N	candidate-user-id
9d8222ba-0049-4f44-8155-1a7169785e52	2025-12-11 17:46:43.168804	\N	You have received a job offer from Test Company	\N	candidate-user-id
7834ee34-d79a-498c-8923-3a58621d93d8	2025-12-11 17:46:43.675201	\N	You have received a job offer from Test Company	\N	candidate-user-id
70fa5cfe-48ee-44b1-b884-8a554f57edd3	2025-12-11 17:46:44.187447	\N	You have received a job offer from Test Company	\N	candidate-user-id
acb4824f-26c9-4479-9c33-1a68bac1657c	2025-12-11 17:46:44.712547	\N	You have received a job offer from Test Company	\N	candidate-user-id
b9da7461-60d9-446d-94fb-98cbc01aa050	2025-12-11 17:46:45.231852	\N	You have received a job offer from Test Company	\N	candidate-user-id
d716064c-6a7b-4124-a460-737ca2b9e698	2025-12-11 17:46:45.789773	\N	You have received a job offer from Test Company	\N	candidate-user-id
b0c0b90a-23f0-4e21-ac2b-2bd4a2ced711	2025-12-11 17:46:46.280783	\N	You have received a job offer from Test Company	\N	candidate-user-id
b7ea617a-97b9-47c7-a837-d073d8f4bbda	2025-12-11 17:46:46.796231	\N	You have received a job offer from Test Company	\N	candidate-user-id
4a5fdecc-e1e1-42cb-a1a0-d4356ef3241c	2025-12-11 17:46:47.309215	\N	You have received a job offer from Test Company	\N	candidate-user-id
b9e15248-28ba-46d6-b052-2d85812a075d	2025-12-11 17:46:47.82745	\N	You have received a job offer from Test Company	\N	candidate-user-id
3773fc83-2c2a-4146-8a58-dee14501c410	2025-12-11 17:46:48.330448	\N	You have received a job offer from Test Company	\N	candidate-user-id
fd0a92b1-bb72-4a25-9fa4-10989c462632	2025-12-11 17:46:48.844649	\N	You have received a job offer from Test Company	\N	candidate-user-id
6f68d9cd-4e35-4965-8dae-c7d3a32c073f	2025-12-11 17:46:49.359259	\N	You have received a job offer from Test Company	\N	candidate-user-id
21a842f2-0a7d-4b20-87af-720a369d7ffb	2025-12-11 17:46:49.873515	\N	You have received a job offer from Test Company	\N	candidate-user-id
6ec6ef55-34e4-49d7-b424-f92d5369f6ff	2025-12-11 17:46:50.385031	\N	You have received a job offer from Test Company	\N	candidate-user-id
c831009b-6755-4db9-a096-d20cab8a62c4	2025-12-11 17:46:50.90198	\N	You have received a job offer from Test Company	\N	candidate-user-id
d577c9cb-5a72-4ab6-9fef-9733539cfef4	2025-12-11 17:46:51.40739	\N	You have received a job offer from Test Company	\N	candidate-user-id
bb1183a7-ef7d-45de-b775-8bf3da19ccd5	2025-12-11 17:46:51.916926	\N	You have received a job offer from Test Company	\N	candidate-user-id
ca78e95f-64cc-4102-96b0-18de66276f1a	2025-12-11 17:46:52.424467	\N	You have received a job offer from Test Company	\N	candidate-user-id
5fb0824f-c8c2-4918-ab0c-553eccc6c3c3	2025-12-11 17:46:52.933047	\N	You have received a job offer from Test Company	\N	candidate-user-id
876198ac-a721-4ae6-a388-8751c12d6a6f	2025-12-11 17:46:53.44098	\N	You have received a job offer from Test Company	\N	candidate-user-id
b5486230-c321-43a6-aa80-54ec94b38975	2025-12-11 17:46:53.946813	\N	You have received a job offer from Test Company	\N	candidate-user-id
f6015a89-c84a-4fbc-8f29-d5eca06546c6	2025-12-11 17:46:54.458916	\N	You have received a job offer from Test Company	\N	candidate-user-id
730bae1e-4ff4-4f1b-b5fe-615e312c7f0b	2025-12-11 17:46:54.967068	\N	You have received a job offer from Test Company	\N	candidate-user-id
0e21a834-ffdf-4f86-be09-759d7db04165	2025-12-11 17:46:55.478533	\N	You have received a job offer from Test Company	\N	candidate-user-id
c88dcf7f-6b75-4f83-b816-161dc3ca2da6	2025-12-11 17:47:24.773712	a1f1328a-8ea3-4425-a45e-4a94be2f384e	New submission for job Developer has been created.	df3493f0-abb2-44b0-80a8-1a065d3451af	candidate-user-id
8ecf5a78-ea41-464f-aee2-06440bcfea6d	2025-12-11 17:47:24.836493	00ae342d-c8f2-4058-84f4-5271ffcf630b	New submission for job Developer has been created.	860f059e-4b1c-4982-814c-51e935375ce9	candidate-user-id
b2489618-2a50-40fc-a74f-e0321882975b	2025-12-11 17:47:24.887632	11c6aa9d-d70d-43cf-a6a3-a79b672d6212	New submission for job Developer has been created.	e91ddc1b-32f3-4c67-b204-847e92237c1a	candidate-user-id
6efcb0a2-f83c-408b-834c-5141be12a01f	2025-12-11 17:47:24.936756	5be4d97a-e654-4649-9605-e56399ff950b	New submission for job Developer has been created.	e769fecb-8a09-43f7-8153-f712571b2fbe	candidate-user-id
16ed0662-b6ad-46f2-ae33-22f975528a00	2025-12-11 17:47:32.279267	\N	You have received a job offer from Test Company	\N	candidate-user-id
64246549-7238-4104-a261-73c9a76ee145	2025-12-11 17:47:32.302866	\N	You have received a job offer from Test Company	\N	candidate-user-id
1caa70fa-79eb-49c9-ad90-1f8deb82d6dc	2025-12-11 17:47:32.319226	\N	You have received a job offer from Test Company	\N	candidate-user-id
633bf815-2a57-45a5-bf86-96a9aa0e32ee	2025-12-11 17:47:32.823841	\N	You have received a job offer from Test Company	\N	candidate-user-id
d880f75b-5ef1-48e5-9cce-9abe372355cc	2025-12-11 17:47:33.332958	\N	You have received a job offer from Test Company	\N	candidate-user-id
179f51b1-3229-48a3-8b5d-117a0ab250b0	2025-12-11 17:47:33.851044	\N	You have received a job offer from Test Company	\N	candidate-user-id
58425b1c-159d-4368-997a-22a54eb14cb3	2025-12-11 17:47:34.353748	\N	You have received a job offer from Test Company	\N	candidate-user-id
9e7fd7f8-45ca-414b-842e-e36e2bc58bbb	2025-12-11 17:47:34.866601	\N	You have received a job offer from Test Company	\N	candidate-user-id
a3185760-1824-477b-a026-ea42c19c851a	2025-12-11 17:47:35.372046	\N	You have received a job offer from Test Company	\N	candidate-user-id
af60e08e-177a-431c-bddd-f3bae5e2c8d6	2025-12-11 17:47:35.875544	\N	You have received a job offer from Test Company	\N	candidate-user-id
3cd426d9-7861-45a8-9075-4d8672887179	2025-12-11 17:47:36.386268	\N	You have received a job offer from Test Company	\N	candidate-user-id
3d66646d-feda-4f36-963e-db119189da88	2025-12-11 17:47:36.896152	\N	You have received a job offer from Test Company	\N	candidate-user-id
1b9c8bad-2b1d-4f43-a5e3-e9e4980a6fe1	2025-12-11 17:47:37.400878	\N	You have received a job offer from Test Company	\N	candidate-user-id
2e62f678-9724-4a42-99ed-2c09a99f58e6	2025-12-11 17:47:37.914393	\N	You have received a job offer from Test Company	\N	candidate-user-id
d3ae730a-3d16-4113-97b2-ba462280823a	2025-12-11 17:47:38.4249	\N	You have received a job offer from Test Company	\N	candidate-user-id
655c798e-b7b5-4349-8e65-87ab480982be	2025-12-11 17:47:38.946576	\N	You have received a job offer from Test Company	\N	candidate-user-id
4e64f910-69e2-4330-81b5-45bc422a576d	2025-12-11 17:47:39.464896	\N	You have received a job offer from Test Company	\N	candidate-user-id
33ea6c1a-da76-418a-be6a-e5e6707c8ca2	2025-12-11 17:47:39.985518	\N	You have received a job offer from Test Company	\N	candidate-user-id
96d710fe-c6eb-46d3-831f-6a998a61783c	2025-12-11 17:47:40.494575	\N	You have received a job offer from Test Company	\N	candidate-user-id
3d27ac5f-fc75-4ec9-97b1-666cdd21235f	2025-12-11 17:47:41.011967	\N	You have received a job offer from Test Company	\N	candidate-user-id
a3c2f707-8abf-4c68-ac68-192ddd318b47	2025-12-11 17:47:41.515276	\N	You have received a job offer from Test Company	\N	candidate-user-id
90d4f59c-a333-4a17-b4e3-a1e71760a0c9	2025-12-11 17:47:42.032057	\N	You have received a job offer from Test Company	\N	candidate-user-id
44a19cde-4122-42b0-9ab6-3481e66d5aff	2025-12-11 17:47:42.539796	\N	You have received a job offer from Test Company	\N	candidate-user-id
c586b4fa-9288-4ba4-bb1f-1226d7e1713f	2025-12-11 17:47:43.046421	\N	You have received a job offer from Test Company	\N	candidate-user-id
90f074ac-ae6d-4851-a770-6df69a4c0bc4	2025-12-11 17:47:43.551038	\N	You have received a job offer from Test Company	\N	candidate-user-id
21647b7d-f853-4b9b-bc9e-fe23ea11318f	2025-12-11 17:47:44.066952	\N	You have received a job offer from Test Company	\N	candidate-user-id
b490cfcb-49c2-49d9-b449-4fedfd57415b	2025-12-11 17:47:44.575858	\N	You have received a job offer from Test Company	\N	candidate-user-id
e09e3400-4b1b-4b0f-a6fa-db5ec67fdf18	2025-12-11 17:47:45.088973	\N	You have received a job offer from Test Company	\N	candidate-user-id
5cd7ec4c-b245-434b-8417-1ab62cd99ec1	2025-12-11 17:47:45.594119	\N	You have received a job offer from Test Company	\N	candidate-user-id
db8b6adb-4765-4d36-9263-21c56f55367f	2025-12-11 17:47:46.118331	\N	You have received a job offer from Test Company	\N	candidate-user-id
dfbecbf4-42eb-4f6b-b7d2-214b2dff80a7	2025-12-11 17:47:46.621505	\N	You have received a job offer from Test Company	\N	candidate-user-id
9b304b03-85ba-4141-8d60-f918d4d297b0	2025-12-11 17:47:47.13416	\N	You have received a job offer from Test Company	\N	candidate-user-id
bc6ff536-5a1a-49cb-a48b-53189d0cdffd	2025-12-11 17:47:47.640258	\N	You have received a job offer from Test Company	\N	candidate-user-id
df073dc5-1fb8-4337-95a5-8f726aff689d	2025-12-11 17:47:48.155646	\N	You have received a job offer from Test Company	\N	candidate-user-id
d5b5312d-25c0-44b3-9404-55ad4f91dd46	2025-12-11 17:47:48.667861	\N	You have received a job offer from Test Company	\N	candidate-user-id
a4982218-461c-4db3-8d90-d05219db3232	2025-12-11 17:47:49.186897	\N	You have received a job offer from Test Company	\N	candidate-user-id
fdd9bd47-d2e9-4455-bbb6-ebad964e162f	2025-12-11 17:47:49.705034	\N	You have received a job offer from Test Company	\N	candidate-user-id
387d6a34-8c3b-41c0-a4c2-237cbd4ed25d	2025-12-11 17:47:50.285669	\N	You have received a job offer from Test Company	\N	candidate-user-id
58019e62-7418-43f0-82a3-d09b389b73e2	2025-12-11 17:47:50.811534	\N	You have received a job offer from Test Company	\N	candidate-user-id
40a22726-19ea-4567-a617-0bdb5b7b1cfb	2025-12-11 17:47:51.31575	\N	You have received a job offer from Test Company	\N	candidate-user-id
8d464704-511e-4e44-85dd-7b7ea16df0bd	2025-12-11 17:48:59.8215	d4032220-3a74-4659-a57b-b4c09701b164	New submission for job Developer has been created.	265ffb10-7cf3-4755-8c96-b2299410f8c7	candidate-user-id
c95d777b-2d50-4ae3-8932-71fb98b5b578	2025-12-11 17:48:59.94014	1fbad444-1a9d-4eba-9e2b-2883263e35fe	New submission for job Developer has been created.	97f92f11-1940-47e5-a3cf-0cedfaaae3e6	candidate-user-id
88cb31ee-dadc-4470-a08a-7cd0c4b8132c	2025-12-11 17:48:59.982768	fb419f6b-07c9-482e-9e63-52c8157be95f	New submission for job Developer has been created.	3c902ee9-b94c-43ca-9610-7b8fcd164881	candidate-user-id
126e1a25-d7ea-4c1d-81f6-ecaae8c06e90	2025-12-11 17:49:00.030942	2c31fe1b-a4db-4f34-8f31-55e5ad9a7d15	New submission for job Developer has been created.	c4a919aa-a888-48f8-8c0f-8affa0643c03	candidate-user-id
d8222b87-67af-4b0c-a0f9-9eb40b29afdc	2025-12-11 17:49:07.708363	\N	You have received a job offer from Test Company	\N	candidate-user-id
6f34b52f-0380-49cb-a837-0cb38ec3c9dc	2025-12-11 17:49:07.732122	\N	You have received a job offer from Test Company	\N	candidate-user-id
1ec3a1b4-4e7a-4de5-a85a-daddf68e80b6	2025-12-11 17:49:08.240662	\N	You have received a job offer from Test Company	\N	candidate-user-id
80231267-848c-4bb1-9a16-47e065a16a81	2025-12-11 17:49:08.750087	\N	You have received a job offer from Test Company	\N	candidate-user-id
0a7b24e7-4a7d-4eeb-92a0-a40efad7f128	2025-12-11 17:49:09.259011	\N	You have received a job offer from Test Company	\N	candidate-user-id
17ad2358-351d-43c5-8117-d57133b0cb58	2025-12-11 17:49:09.768245	\N	You have received a job offer from Test Company	\N	candidate-user-id
f9c680ae-4490-4f13-8b34-13c65b4960fd	2025-12-11 17:49:10.30356	\N	You have received a job offer from Test Company	\N	candidate-user-id
8f2b3074-f46c-44e8-b38b-4ef409bf8070	2025-12-11 17:49:10.811064	\N	You have received a job offer from Test Company	\N	candidate-user-id
ab5b6182-8a0c-41ea-999c-7aa46a08989d	2025-12-11 17:49:11.325831	\N	You have received a job offer from Test Company	\N	candidate-user-id
56094a5a-8321-4158-bd98-636e3560a89f	2025-12-11 17:49:11.842318	\N	You have received a job offer from Test Company	\N	candidate-user-id
10947a67-2123-44bd-a2f9-7b59b667300b	2025-12-11 17:49:12.3584	\N	You have received a job offer from Test Company	\N	candidate-user-id
d8dd971d-eb1e-466a-9b44-25f16f1bd80f	2025-12-11 17:49:12.875596	\N	You have received a job offer from Test Company	\N	candidate-user-id
094ed9f7-447c-418c-86d0-c52aeb508ba2	2025-12-11 17:49:13.394345	\N	You have received a job offer from Test Company	\N	candidate-user-id
fb32c669-fe03-43a4-8d9b-766e2f6b9415	2025-12-11 17:49:13.908694	\N	You have received a job offer from Test Company	\N	candidate-user-id
2065d846-819a-41a4-b882-15538d784d5e	2025-12-11 17:49:14.420534	\N	You have received a job offer from Test Company	\N	candidate-user-id
158a34d7-423d-4dbb-94de-435ad74332ef	2025-12-11 17:49:14.925439	\N	You have received a job offer from Test Company	\N	candidate-user-id
2bcb4245-d4b3-4144-977b-467e593ff583	2025-12-11 17:49:15.43415	\N	You have received a job offer from Test Company	\N	candidate-user-id
ff67ab26-f901-4724-95ee-bf030cba120d	2025-12-11 17:49:15.941586	\N	You have received a job offer from Test Company	\N	candidate-user-id
95795649-6524-47bd-ba8d-7466f096e9aa	2025-12-11 17:49:16.452712	\N	You have received a job offer from Test Company	\N	candidate-user-id
d6b3b0fe-c86e-4308-a262-3151f85548c0	2025-12-11 17:49:16.960172	\N	You have received a job offer from Test Company	\N	candidate-user-id
b6a64ad9-596a-4666-a810-4102e648c5bb	2025-12-11 17:49:17.465641	\N	You have received a job offer from Test Company	\N	candidate-user-id
67661e1e-5cf9-47c1-88c7-57deaabd36ec	2025-12-11 17:49:17.9776	\N	You have received a job offer from Test Company	\N	candidate-user-id
6e6d48a1-86d8-4682-a0f6-bcabf6c2b158	2025-12-11 17:49:18.485743	\N	You have received a job offer from Test Company	\N	candidate-user-id
9d905a3d-8880-49d1-a83f-aab08cd0a579	2025-12-11 17:49:18.996256	\N	You have received a job offer from Test Company	\N	candidate-user-id
5abc4c0e-2102-4f6a-8b3c-48ddaffb9cbc	2025-12-11 17:49:19.50451	\N	You have received a job offer from Test Company	\N	candidate-user-id
cd725bf2-4e9a-485a-9cb8-41961a2e5d61	2025-12-11 17:49:20.0134	\N	You have received a job offer from Test Company	\N	candidate-user-id
4291f3e8-9afd-4cd0-a0d8-d09159e80873	2025-12-11 17:49:20.526517	\N	You have received a job offer from Test Company	\N	candidate-user-id
438d6bde-de29-4673-b344-4e7b0c6df2d4	2025-12-11 17:49:21.039314	\N	You have received a job offer from Test Company	\N	candidate-user-id
c4d8c3c6-186d-4e91-a961-444f5a53ab79	2025-12-11 17:49:21.552965	\N	You have received a job offer from Test Company	\N	candidate-user-id
8b58a7f5-6abf-42d6-95cd-e2350ad40057	2025-12-11 17:49:22.056047	\N	You have received a job offer from Test Company	\N	candidate-user-id
26dc17f0-1bfa-4b0f-8801-435a2bea417a	2025-12-11 17:49:22.590468	\N	You have received a job offer from Test Company	\N	candidate-user-id
37b3ce23-3d85-46a2-bb6c-c3d952dbceea	2025-12-11 17:49:23.132016	\N	You have received a job offer from Test Company	\N	candidate-user-id
ac617606-0633-4058-90fa-579e04befa0d	2025-12-11 17:49:23.633621	\N	You have received a job offer from Test Company	\N	candidate-user-id
efb4f39f-bac1-4b83-bb07-70bfeb043d8c	2025-12-11 17:49:24.148193	\N	You have received a job offer from Test Company	\N	candidate-user-id
a85e79bf-c88f-4ff6-90b5-4e2859ba3d0d	2025-12-11 17:49:24.649244	\N	You have received a job offer from Test Company	\N	candidate-user-id
d1320d82-550c-46a3-a525-9e82438ab68b	2025-12-11 17:49:25.159815	\N	You have received a job offer from Test Company	\N	candidate-user-id
fc0d39df-2105-4bcc-bcde-209d18782c32	2025-12-11 17:49:25.67114	\N	You have received a job offer from Test Company	\N	candidate-user-id
5917fcf1-3220-497e-9d33-339721929784	2025-12-11 17:49:26.182596	\N	You have received a job offer from Test Company	\N	candidate-user-id
6497797d-c230-41e0-a65d-b2c7835a8e2c	2025-12-11 17:49:26.758542	\N	You have received a job offer from Test Company	\N	candidate-user-id
3ed1e8df-c6f3-46b3-bc54-d6fba939377a	2025-12-11 17:49:27.263103	\N	You have received a job offer from Test Company	\N	candidate-user-id
18f6f455-b372-4de0-bb5f-aa7576960835	2025-12-11 17:49:30.404429	6ef44687-f355-4881-bdc1-343efc994e7f	New submission for job Developer has been created.	13784738-0d9b-4013-bfbc-328fe7c26152	candidate-user-id
21a07fc4-d858-4f6b-818a-91af0e7ad193	2025-12-11 17:49:30.486637	896cae18-d5e6-4423-8029-812bc7d26464	New submission for job Developer has been created.	76205547-2910-4381-97f6-c2b617abf79c	candidate-user-id
efe30d62-263c-43b5-b818-c173a12515dd	2025-12-11 17:49:30.545592	52ef9a35-d1b2-4ff5-a108-d7c9e9be56d8	New submission for job Developer has been created.	0a3cb9fa-44a2-4cec-af8b-5de97493839b	candidate-user-id
a82f4568-2745-47d9-bb0d-39cc695ed1a5	2025-12-11 17:49:30.614035	e2858980-b87c-44a6-b426-2f2fbbe055f5	New submission for job Developer has been created.	17e050a8-3338-4b0c-8cc8-730dedfba2f9	candidate-user-id
1be714f0-618c-4b2b-b8e6-319e46f09f10	2025-12-11 17:49:38.226116	\N	You have received a job offer from Test Company	\N	candidate-user-id
a552f4bd-a9b0-4cd7-9b33-7fde528dc51b	2025-12-11 17:49:38.251191	\N	You have received a job offer from Test Company	\N	candidate-user-id
3f3933f0-4b2d-47a9-995a-22eec26f2031	2025-12-11 17:49:38.273397	\N	You have received a job offer from Test Company	\N	candidate-user-id
78a717c0-a920-46d2-aca6-e9d16e782cb0	2025-12-11 17:49:38.788962	\N	You have received a job offer from Test Company	\N	candidate-user-id
75aaf742-d51f-4214-8022-598418e37e1c	2025-12-11 17:49:39.30475	\N	You have received a job offer from Test Company	\N	candidate-user-id
063bb85d-74de-4907-8d42-17f29d9e0d1b	2025-12-11 17:49:39.823939	\N	You have received a job offer from Test Company	\N	candidate-user-id
f92aa9c9-087e-40ab-b1f5-9932a69e2e5c	2025-12-11 17:49:40.333238	\N	You have received a job offer from Test Company	\N	candidate-user-id
03666e47-dd1b-4e97-adc0-cb9230d35eaf	2025-12-11 17:49:40.858905	\N	You have received a job offer from Test Company	\N	candidate-user-id
e5279b24-78d2-4074-a643-64e4d7bad699	2025-12-11 17:49:41.370598	\N	You have received a job offer from Test Company	\N	candidate-user-id
e3d9a090-34db-422f-84b3-89bba2af3050	2025-12-11 17:49:41.898192	\N	You have received a job offer from Test Company	\N	candidate-user-id
aa99a506-e078-4865-9d76-24edee096edf	2025-12-11 17:49:42.405248	\N	You have received a job offer from Test Company	\N	candidate-user-id
75e9ba8e-798e-4930-a762-36c0feed7006	2025-12-11 17:49:42.92355	\N	You have received a job offer from Test Company	\N	candidate-user-id
b6339e7d-e67c-456b-8f93-04951ed39652	2025-12-11 17:49:43.439169	\N	You have received a job offer from Test Company	\N	candidate-user-id
86f89d65-ede2-4876-a70a-1dfea6061850	2025-12-11 17:49:43.947113	\N	You have received a job offer from Test Company	\N	candidate-user-id
8cdd34eb-f1cb-4a43-b79d-964b6999172e	2025-12-11 17:49:44.452684	\N	You have received a job offer from Test Company	\N	candidate-user-id
a6e702c7-4b92-468a-ba1b-b26dde07ae6d	2025-12-11 17:49:44.960981	\N	You have received a job offer from Test Company	\N	candidate-user-id
700f48b3-3401-4f33-af59-45593a69a6c4	2025-12-11 17:49:45.477283	\N	You have received a job offer from Test Company	\N	candidate-user-id
7dc0a2b4-ade4-4298-a6c1-9065667aa5e3	2025-12-11 17:49:45.976995	\N	You have received a job offer from Test Company	\N	candidate-user-id
7d898bce-cead-4b16-965c-09d4a97be7fb	2025-12-11 17:49:46.484966	\N	You have received a job offer from Test Company	\N	candidate-user-id
a6d6c912-704e-4657-b5dd-aa217e9f1546	2025-12-11 17:49:46.993918	\N	You have received a job offer from Test Company	\N	candidate-user-id
94e7231b-a8c3-4fe9-8f34-f2d26ef438b0	2025-12-11 17:49:47.508648	\N	You have received a job offer from Test Company	\N	candidate-user-id
e8967ce5-d887-4613-bd2f-06dcd22825a0	2025-12-11 17:49:48.030127	\N	You have received a job offer from Test Company	\N	candidate-user-id
879e493e-b2f4-457a-b0c4-2a12ee61b59b	2025-12-11 17:49:48.551543	\N	You have received a job offer from Test Company	\N	candidate-user-id
7e8de24c-fc67-4f2f-950f-d993bfd7fb80	2025-12-11 17:49:49.055601	\N	You have received a job offer from Test Company	\N	candidate-user-id
5e3884c4-5883-471c-a24a-3e7b40980d81	2025-12-11 17:49:49.56526	\N	You have received a job offer from Test Company	\N	candidate-user-id
a5d09eff-2da4-457a-aeee-7fb02e766aba	2025-12-11 17:49:50.073032	\N	You have received a job offer from Test Company	\N	candidate-user-id
66a53d4b-de0e-4bec-8206-c4482aeab574	2025-12-11 17:49:50.587293	\N	You have received a job offer from Test Company	\N	candidate-user-id
7e1fdbfe-76fa-40e8-a163-ed4eb66d867f	2025-12-11 17:49:51.092972	\N	You have received a job offer from Test Company	\N	candidate-user-id
d3cbe14e-600b-4608-9fec-19d6b27ad9bc	2025-12-11 17:49:51.620361	\N	You have received a job offer from Test Company	\N	candidate-user-id
cba04cbc-778b-44da-89d1-6c22900dbb9e	2025-12-11 17:49:52.127606	\N	You have received a job offer from Test Company	\N	candidate-user-id
19bca8fe-bc08-4646-b41a-3b7d97f9900b	2025-12-11 17:49:52.65291	\N	You have received a job offer from Test Company	\N	candidate-user-id
de4f0b29-5470-43ef-9fe5-edba69823395	2025-12-11 17:49:53.156643	\N	You have received a job offer from Test Company	\N	candidate-user-id
8233da37-4da8-49e0-b151-a4d8356c58ce	2025-12-11 17:49:53.676419	\N	You have received a job offer from Test Company	\N	candidate-user-id
6d122989-5ed1-44b0-9b1e-2db2c98e7d6f	2025-12-11 17:49:54.201713	\N	You have received a job offer from Test Company	\N	candidate-user-id
7b4d347d-b70b-4920-bd71-05e7bc384c8c	2025-12-11 17:49:54.712945	\N	You have received a job offer from Test Company	\N	candidate-user-id
380110bf-3750-4316-962d-d7a8458189e9	2025-12-11 17:49:55.223603	\N	You have received a job offer from Test Company	\N	candidate-user-id
40cf5bc7-b35d-43e1-8447-90957f5fb905	2025-12-11 17:49:55.73088	\N	You have received a job offer from Test Company	\N	candidate-user-id
0e2803f7-ca64-44d0-8199-72259f69c035	2025-12-11 17:49:56.253146	\N	You have received a job offer from Test Company	\N	candidate-user-id
7c69eacb-1042-4078-96fb-359802ddc6ea	2025-12-11 17:49:56.76806	\N	You have received a job offer from Test Company	\N	candidate-user-id
a0c87cc3-9b27-4adc-9573-6b3a4a5a94e1	2025-12-11 17:49:57.285604	\N	You have received a job offer from Test Company	\N	candidate-user-id
92d82c80-6071-4a2b-b220-319782101c33	2025-12-11 17:50:22.612791	e8d88ae3-5c69-4c3a-a05c-06b43ee105be	New submission for job Developer has been created.	13971f8b-d77c-4e7b-8a1a-0db41b55476e	candidate-user-id
85a6df79-fde3-4e62-bce4-aa7850b79bed	2025-12-11 17:50:22.692261	c7719b59-2759-4d87-a978-b2524ea70aaa	New submission for job Developer has been created.	b554fe92-d9ca-4381-8c4c-dc2c25482ba7	candidate-user-id
66959bba-6846-4ede-8656-862b43ff0749	2025-12-11 17:50:22.747405	236b0fce-5a31-4855-a352-9658e4d40eac	New submission for job Developer has been created.	15ce7b94-d3ab-47a7-acf9-ec4282291b8d	candidate-user-id
57811b0f-5126-4422-852b-e7dab86eae8a	2025-12-11 17:50:22.794733	f3f1a69f-2dc5-4ea3-af2d-8ba927bbc04a	New submission for job Developer has been created.	4fbe6ee6-80fc-4386-8050-58180be7b342	candidate-user-id
802e8ea7-c6a3-4a11-a08c-93bd89c976fa	2025-12-11 17:50:31.372675	\N	You have received a job offer from Test Company	\N	candidate-user-id
4677fe92-e9ec-443a-a58b-ff1bf3174027	2025-12-11 17:50:31.392945	\N	You have received a job offer from Test Company	\N	candidate-user-id
60c753b4-8689-44ad-951f-7f2ecbf6f420	2025-12-11 17:50:31.900929	\N	You have received a job offer from Test Company	\N	candidate-user-id
2c5cbbd2-7df1-4e8a-99e5-5e50572f95f6	2025-12-11 17:50:32.411259	\N	You have received a job offer from Test Company	\N	candidate-user-id
b2b74fb0-f8a0-4a1d-8fdb-b9474859d821	2025-12-11 17:50:32.926383	\N	You have received a job offer from Test Company	\N	candidate-user-id
4279b086-4370-40d9-8fda-58a5b09123cc	2025-12-11 17:50:33.432202	\N	You have received a job offer from Test Company	\N	candidate-user-id
cc92b1f0-a9b2-41d7-a6ca-18a50e994847	2025-12-11 17:50:33.941984	\N	You have received a job offer from Test Company	\N	candidate-user-id
69fd8599-8a09-4180-9655-68be4244179d	2025-12-11 17:50:34.447901	\N	You have received a job offer from Test Company	\N	candidate-user-id
27d7b369-1989-4675-b1d6-08d68948d011	2025-12-11 17:50:34.953541	\N	You have received a job offer from Test Company	\N	candidate-user-id
5ad6261d-9c3a-46f5-943b-655d530cd6b8	2025-12-11 17:50:35.465712	\N	You have received a job offer from Test Company	\N	candidate-user-id
fae8c415-d75d-434c-a4fd-9e7fdcf8174a	2025-12-11 17:50:35.968184	\N	You have received a job offer from Test Company	\N	candidate-user-id
ac67130c-da20-4ef3-8a02-6c7537bda489	2025-12-11 17:50:36.484677	\N	You have received a job offer from Test Company	\N	candidate-user-id
5a6b5c77-89cd-4ae2-928d-18ddf881f579	2025-12-11 17:50:37.000928	\N	You have received a job offer from Test Company	\N	candidate-user-id
7a432cf6-3a85-44be-b622-515122255ff9	2025-12-11 17:50:37.510004	\N	You have received a job offer from Test Company	\N	candidate-user-id
c14c18c0-23e2-4223-a607-e8dc0ad8e565	2025-12-11 17:50:38.015662	\N	You have received a job offer from Test Company	\N	candidate-user-id
3295422e-4d91-4614-a9cc-c8f16f5452c9	2025-12-11 17:50:38.527985	\N	You have received a job offer from Test Company	\N	candidate-user-id
7da8ed06-aac4-48e1-8821-26b33ff370a4	2025-12-11 17:50:39.038314	\N	You have received a job offer from Test Company	\N	candidate-user-id
02aa69d3-772e-431a-a27d-2a1ae947c189	2025-12-11 17:50:39.543939	\N	You have received a job offer from Test Company	\N	candidate-user-id
37a24954-891c-498e-a956-2d25dfd29b4d	2025-12-11 17:50:40.059632	\N	You have received a job offer from Test Company	\N	candidate-user-id
1b240418-37fb-498c-939d-94151d9f3884	2025-12-11 17:50:40.594317	\N	You have received a job offer from Test Company	\N	candidate-user-id
684b90af-a324-4365-bf52-11ec6a3f7604	2025-12-11 17:50:41.106791	\N	You have received a job offer from Test Company	\N	candidate-user-id
10049d76-ee12-426a-8df1-f8f0579ed177	2025-12-11 17:50:41.619317	\N	You have received a job offer from Test Company	\N	candidate-user-id
4c84817d-5569-4096-907c-34a4fb8d1a38	2025-12-11 17:50:42.141758	\N	You have received a job offer from Test Company	\N	candidate-user-id
0a2ab93d-465a-4d9c-9e03-9ae59f55a73d	2025-12-11 17:50:42.662563	\N	You have received a job offer from Test Company	\N	candidate-user-id
a8a68907-1f23-43b3-8901-379c3d8eae90	2025-12-11 17:50:43.17518	\N	You have received a job offer from Test Company	\N	candidate-user-id
e249ca7a-11f0-430d-a14f-8ece952507f1	2025-12-11 17:50:43.684284	\N	You have received a job offer from Test Company	\N	candidate-user-id
709aa583-27fe-4fdb-90f0-e666272c9667	2025-12-11 17:50:44.205369	\N	You have received a job offer from Test Company	\N	candidate-user-id
81d7b691-ae56-48af-9745-a189b190493e	2025-12-11 17:50:44.721151	\N	You have received a job offer from Test Company	\N	candidate-user-id
f791af61-2156-4a93-8853-642feb25e4a1	2025-12-11 17:50:45.250979	\N	You have received a job offer from Test Company	\N	candidate-user-id
7d420aa9-8467-43ed-a930-fb34da7f6056	2025-12-11 17:50:45.751493	\N	You have received a job offer from Test Company	\N	candidate-user-id
7391bfd1-7fa7-4320-bef2-f6c3d8c06ca8	2025-12-11 17:50:46.271377	\N	You have received a job offer from Test Company	\N	candidate-user-id
36aee43f-e6e2-4a05-a99f-abdc97fdbb55	2025-12-11 17:50:46.797153	\N	You have received a job offer from Test Company	\N	candidate-user-id
4166caf6-ec28-419b-ac38-40cee7f672d2	2025-12-11 17:50:47.313074	\N	You have received a job offer from Test Company	\N	candidate-user-id
b8eb4a3a-2862-47f1-88db-d20edf65d12c	2025-12-11 17:50:47.823238	\N	You have received a job offer from Test Company	\N	candidate-user-id
68682dee-5a2e-447e-9439-cfac5beeeb17	2025-12-11 17:50:48.345094	\N	You have received a job offer from Test Company	\N	candidate-user-id
d3aa32de-ca43-40e8-9fb9-13c90a70f04a	2025-12-11 17:50:48.856002	\N	You have received a job offer from Test Company	\N	candidate-user-id
5756f85f-66a9-4803-a714-b1a5ca12a9cb	2025-12-11 17:50:49.374255	\N	You have received a job offer from Test Company	\N	candidate-user-id
4c3cd905-ebf9-430e-8ea7-83f276c6ab6f	2025-12-11 17:50:49.886936	\N	You have received a job offer from Test Company	\N	candidate-user-id
e43c8114-2450-420b-9e73-20328606cb88	2025-12-11 17:50:50.403394	\N	You have received a job offer from Test Company	\N	candidate-user-id
b114a701-5c56-4716-b74a-0369780f06c2	2025-12-11 17:50:50.926075	\N	You have received a job offer from Test Company	\N	candidate-user-id
27db4583-3526-40ef-aa08-eb697d20e839	2025-12-11 17:51:12.004413	6132e9f1-3d25-4f80-b955-189137611f8b	New submission for job Developer has been created.	8e9cef1c-32bc-4eec-a3ac-738def809b5b	candidate-user-id
907896d6-c300-4f3c-8803-11a8759912b8	2025-12-11 17:51:12.095428	15f5ccf4-60f7-4fa4-bcdd-7e5e04a0b5a3	New submission for job Developer has been created.	8d97b5a5-9b47-490b-85ab-2753283c65ff	candidate-user-id
2c8a3d30-e88c-4295-8eec-690fb00c211b	2025-12-11 17:51:12.16743	488b913f-db5c-4428-bc75-e2bc49359288	New submission for job Developer has been created.	dd8dbe3e-3c51-46a9-b4a2-b333393db035	candidate-user-id
7bc5bd34-ab2d-4b8a-a120-a40d0c1e7ebb	2025-12-11 17:51:12.21574	191cfd7d-78ed-4a9a-a899-1fdfec0bfb4d	New submission for job Developer has been created.	83723f9e-2cb9-4ce1-a58a-a36f67ae07e5	candidate-user-id
e6362ecd-125a-4578-8e75-a7268162573a	2025-12-11 17:51:19.830405	\N	You have received a job offer from Test Company	\N	candidate-user-id
0bed5e7f-1b30-4450-ad8d-92bfc80b5edd	2025-12-11 17:51:19.854316	\N	You have received a job offer from Test Company	\N	candidate-user-id
0d02cfed-f0c1-4d22-905b-0fab647e2bda	2025-12-11 17:51:19.874242	\N	You have received a job offer from Test Company	\N	candidate-user-id
e2447232-2f25-4eff-aa23-bc1ba349b49c	2025-12-11 17:51:20.380365	\N	You have received a job offer from Test Company	\N	candidate-user-id
cf2222f5-a540-41bc-afd2-e19d4b5e00ba	2025-12-11 17:51:20.89268	\N	You have received a job offer from Test Company	\N	candidate-user-id
3698646c-8299-49d8-8364-8fa284fc199a	2025-12-11 17:51:21.417161	\N	You have received a job offer from Test Company	\N	candidate-user-id
fb08d170-8db2-4126-bc8e-f3d4a2133d4f	2025-12-11 17:51:21.928547	\N	You have received a job offer from Test Company	\N	candidate-user-id
dce9cc01-99f1-4db1-8210-0eb0d066787a	2025-12-11 17:51:22.437669	\N	You have received a job offer from Test Company	\N	candidate-user-id
cd70fd7b-52ab-4fe8-8dd3-5d80b05ff39b	2025-12-11 17:51:22.94264	\N	You have received a job offer from Test Company	\N	candidate-user-id
6dfd128b-101b-4fc2-8d47-34e12772ee8c	2025-12-11 17:51:23.451269	\N	You have received a job offer from Test Company	\N	candidate-user-id
fd77b606-c999-41e8-a6e6-577952506303	2025-12-11 17:51:23.961138	\N	You have received a job offer from Test Company	\N	candidate-user-id
6e5fd586-6f79-4e31-b672-1d710b482453	2025-12-11 17:51:24.4696	\N	You have received a job offer from Test Company	\N	candidate-user-id
5ca18133-c667-419a-8d40-dbd32785963a	2025-12-11 17:51:24.984632	\N	You have received a job offer from Test Company	\N	candidate-user-id
b8ab0f06-4f3b-43e7-9448-77f6f5513b17	2025-12-11 17:51:25.488505	\N	You have received a job offer from Test Company	\N	candidate-user-id
34cc0deb-9c87-4aa5-bb8c-4f47fed8b105	2025-12-11 17:51:25.992893	\N	You have received a job offer from Test Company	\N	candidate-user-id
f1c9c29c-a780-451a-9080-38e91b1f30b4	2025-12-11 17:51:26.511799	\N	You have received a job offer from Test Company	\N	candidate-user-id
30846d7f-fbb0-4497-a261-243057f39eeb	2025-12-11 17:51:27.023722	\N	You have received a job offer from Test Company	\N	candidate-user-id
2bd96bdd-a3ed-44c5-8cce-15a46e4a6f3e	2025-12-11 17:51:27.533165	\N	You have received a job offer from Test Company	\N	candidate-user-id
5c63b076-dcdc-4cd5-bfa0-93f9fa0b4439	2025-12-11 17:51:28.036799	\N	You have received a job offer from Test Company	\N	candidate-user-id
e3a52ba8-6d43-4650-a877-b468f6f0ce06	2025-12-11 17:51:28.548203	\N	You have received a job offer from Test Company	\N	candidate-user-id
9a467c5e-f346-4455-b607-f629ea4f8f19	2025-12-11 17:51:29.068749	\N	You have received a job offer from Test Company	\N	candidate-user-id
cf9472b5-1a4f-410e-8c47-8fe26dcfc996	2025-12-11 17:51:29.586667	\N	You have received a job offer from Test Company	\N	candidate-user-id
40f6b100-d0d3-4669-bc53-14b53d16dd88	2025-12-11 17:51:30.094094	\N	You have received a job offer from Test Company	\N	candidate-user-id
26de62fd-cd9a-4839-8eca-85103f2953f7	2025-12-11 17:51:30.629077	\N	You have received a job offer from Test Company	\N	candidate-user-id
8efcf4db-39ab-46c7-8ccb-02f55909937c	2025-12-11 17:51:31.144305	\N	You have received a job offer from Test Company	\N	candidate-user-id
d8893846-5f18-4fb4-86a6-452681d4b3c1	2025-12-11 17:51:31.665072	\N	You have received a job offer from Test Company	\N	candidate-user-id
d3134308-be73-494a-8b29-c82972b66ad4	2025-12-11 17:51:32.173595	\N	You have received a job offer from Test Company	\N	candidate-user-id
0c153200-0125-4bd4-8041-1ba1d89ca460	2025-12-11 17:51:32.680832	\N	You have received a job offer from Test Company	\N	candidate-user-id
4b47c27a-37d0-4be0-8750-97a857bfe102	2025-12-11 17:51:33.188555	\N	You have received a job offer from Test Company	\N	candidate-user-id
5f18b84f-d6c4-4a53-9a9f-5784f8c37dce	2025-12-11 17:51:33.695523	\N	You have received a job offer from Test Company	\N	candidate-user-id
d7694487-b65a-4f05-b4b2-ef801545394b	2025-12-11 17:51:34.208209	\N	You have received a job offer from Test Company	\N	candidate-user-id
f4a90fa9-5d70-4c45-a1e6-2e62c30b4247	2025-12-11 17:51:34.71206	\N	You have received a job offer from Test Company	\N	candidate-user-id
d2c6289b-899c-44da-a706-2555e7370cf2	2025-12-11 17:51:35.226837	\N	You have received a job offer from Test Company	\N	candidate-user-id
ba30ee7a-100f-45d3-b5d2-c8af5efa6468	2025-12-11 17:51:35.743328	\N	You have received a job offer from Test Company	\N	candidate-user-id
0141249b-c0c0-4e52-9b13-ca6a2b6641ab	2025-12-11 17:51:36.247089	\N	You have received a job offer from Test Company	\N	candidate-user-id
c684a99f-ec04-40ad-9789-de9569c10618	2025-12-11 17:51:36.756684	\N	You have received a job offer from Test Company	\N	candidate-user-id
acf42f62-c4ae-4cdf-bcfe-0e26372d6938	2025-12-11 17:51:37.263747	\N	You have received a job offer from Test Company	\N	candidate-user-id
7d3560ff-3cee-4bce-8950-a1f5d34980d0	2025-12-11 17:51:37.774579	\N	You have received a job offer from Test Company	\N	candidate-user-id
08425fc6-5190-4da4-9dff-e6a17b934639	2025-12-11 17:51:38.286518	\N	You have received a job offer from Test Company	\N	candidate-user-id
c8166f2e-4980-4e9f-9131-0c8d924b18c2	2025-12-11 17:51:38.807037	\N	You have received a job offer from Test Company	\N	candidate-user-id
\.


--
-- Data for Name: submission_task; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.submission_task (task_id, submission_id) FROM stdin;
72255a6e-de83-4f1a-8077-14ca9fd19084	ac8881de-d1eb-421a-8025-a0a1494691e1
5194980f-56e8-4b6a-a277-86bff9e7e2b1	eaccc143-28b4-4e54-8cdd-5b56462dfb8a
08678c8f-893c-4a8e-aca1-932dc758027d	7f129a33-4555-47c3-83ab-aeba013a766a
\.


--
-- Data for Name: submissions; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.submissions (id, creation_timestamp, update_timestamp, city, country, cv_file_path, email, name, phone_number, recruitment_source, region, surname, job_id, cv_file_id, user_id, status, user_code, test_case_passed, total_test_cases, test_cases_passed, time_used) FROM stdin;
306dd3cc-947b-4583-b402-c4ffe931ae2f	2024-06-08 16:54:16.955238	2024-06-08 16:54:16.955747	Warsaw	Poland	8b130c3a-becb-4426-8f64-06bd682652a4	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	\N	\N	\N	\N	\N	\N	\N	\N
5d2fd343-d52a-4d80-937c-4eaae8607177	2024-06-08 17:30:11.170093	2024-06-08 17:30:11.17023	Warsaw	Poland	1ff26acc-af76-4d0a-ac38-eda00eee90a4	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	\N	\N	\N	\N	\N	\N	\N	\N
9d375085-aa9b-4b45-a647-0808088c685a	2024-06-08 17:37:35.08518	2024-06-08 17:37:35.085695	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	7c7c65ec-9daa-448c-af6a-a1cd82b048ea	\N	\N	\N	\N	\N	\N	\N
80d0a0ab-0785-47ef-9a7a-64d13604f770	2024-06-08 19:33:23.483774	2024-06-08 19:33:23.484228	Test	Test	\N	test@test.com	testowy	123456789	Indeed	Test	test	baf5832a-a6f7-4a7a-8a1c-1cafb36c81dd	e81da717-f021-42cf-aed9-96b0245fbda7	\N	\N	\N	\N	\N	\N	\N
d6726ff6-7b13-41d7-a596-a13c730c0886	2024-06-08 22:56:45.323412	2024-06-08 22:56:45.324113	Warszawa	Polska	\N	piotr.nowak@test.com	Piotr	123456789	LinkedIn	Mazowieckie	Nowak	4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	aaf3b11a-d30d-4a65-b2f3-bab7c30a6185	\N	\N	\N	\N	\N	\N	\N
f7042ec1-e015-49d8-98cd-eb81f942159b	2024-06-08 23:08:00.470225	2024-06-08 23:08:00.470297	Warszawa	Polska	\N	tomasz.kowalski@test.com	Tomasz	123456789	Polecenie	Mazowieckie	Kowalski	4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	77678db5-634c-4c62-bca4-931257899672	\N	\N	\N	\N	\N	\N	\N
39eba3ea-d36c-4a3b-a125-23133d840f51	2024-06-08 23:37:47.406619	2024-06-08 23:37:47.406654	Warszawa	Polska	\N	tomasz.nowacki@test.com	Tomasz	123456789	LinkedIn	Mazowieckie	Nowacki	b8d7a266-321b-4360-9305-9553ac3f80a7	31d1e0a1-1f97-45c0-95d3-a4ef4c0c8836	\N	\N	\N	\N	\N	\N	\N
f816cd77-061b-47b5-a3e6-515fd8ba4b78	2024-06-08 23:41:31.28602	2024-06-08 23:41:31.286061	Warszawa	Polska	\N	tomasz.kot@test.com	Tomasz	123456789	LinkedIn	Mazowieckie	Kot	48902f65-0b5e-41d8-b028-b407fca05e02	6a768b39-4734-433d-a893-f162c02627a0	\N	\N	\N	\N	\N	\N	\N
8ffd7aee-db2a-48a9-9f85-f9ace4349bf2	2024-06-09 00:12:11.76311	2024-06-09 00:12:11.763188	Warszawa	Polska	\N	tomasz.kowalski@test.com	Tomasz	123456789	LinkedIn	Mazowieckie	Kowalski	48902f65-0b5e-41d8-b028-b407fca05e02	2e68de1a-60bd-4726-a25b-53e6a7df7ec4	\N	\N	\N	\N	\N	\N	\N
8363ec02-628f-4343-bb95-0075af6b58be	2024-06-09 00:15:37.316048	2024-06-09 00:15:37.31613	Warszawa	Polska	\N	tom.smith@test.com	Tom 	123456789	LinkedIn	Mazowieckie	Smith	48902f65-0b5e-41d8-b028-b407fca05e02	8b76f7a9-2073-4b0f-a12c-fe1ed3e30bae	\N	\N	\N	\N	\N	\N	\N
c29f0664-df44-40cb-9414-479243e13b1e	2024-06-09 16:13:27.657148	2024-06-09 16:13:27.65718	Warszawa	Polska	\N	tomasz.nowak@test.com	Tomasz	123456789	Indeed	Mazowieckie	Nowak	4ddf5385-c71f-48d2-bcc1-dae0468835b0	4701dff1-ee2e-4e8e-aea7-fcef5ff318f4	\N	\N	\N	\N	\N	\N	\N
b2c3f80e-a610-41e3-8a67-35a041a02d34	2024-06-09 16:44:38.461343	2024-06-09 16:44:38.461935	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	04adbbda-b891-43c0-ac34-63329b0636c4	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
6ae98327-0a3f-4a3d-9037-215f6b89f371	2024-06-09 17:23:24.93298	2024-06-09 17:23:24.933038	Warszawa	Polska	\N	test.consumer@test.com	test	123456789	LinkedIn	Mazowieckie	consumer	95f73d56-b9a0-45b9-9626-ab2d41d15bc2	29b0e1eb-7031-4058-bb64-11a7f4d411a1	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
6007c40d-5710-409c-86bf-62b634027746	2024-06-09 17:42:46.828572	2024-06-09 17:42:46.828613	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	192ac9b7-f0e4-4ad5-8f76-8305d8736a5c	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
2951a904-b172-4c5f-87c9-975a82db3113	2024-06-09 17:45:26.597009	2024-06-09 17:45:26.597064	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	a7f2d6a2-f5ad-46ab-b18c-5f3bb84a616a	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
c04049f7-c56c-4e06-837b-a57c3fa70d47	2024-06-09 17:57:47.363579	2024-06-09 17:57:47.363647	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	09ca4b1d-a8aa-43c5-965b-e0f6f2cd85e5	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
30f1cf23-cc22-4382-a19b-cf8447084442	2024-06-09 18:00:07.172422	2024-06-09 18:00:07.172479	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	bad51480-3adf-4267-8523-3845fed7884b	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
8ab04c0d-9aed-405e-b7c8-ded187aa8a60	2024-06-09 18:10:38.245582	2024-06-09 18:10:38.24565	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	2efb26e1-0f6a-49f7-9305-63b71605c61f	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
c1662431-f8c1-4be9-8bc2-279736b1b973	2024-06-09 18:22:24.601917	2024-06-09 18:22:24.602506	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	85bc4806-2644-4e55-8379-ddc6e6caca97	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
961275f0-c505-45ec-b74d-dfeb1a48bee2	2024-06-09 18:26:10.56868	2024-06-09 18:26:10.569138	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	4678ec5b-0200-40f6-bef0-2f81382f18c6	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
396b6e80-d601-4c8a-a251-9b5b399bc9be	2024-06-09 18:31:06.702048	2024-06-09 18:31:06.702102	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	21ef6766-fc17-4d26-ac60-c926e88355bf	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
0e2f252b-1e9e-48ab-a123-e03d14a3b8d0	2024-06-09 18:31:29.764939	2024-06-09 18:31:29.765003	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	6e47a9ed-712f-4789-9a13-548b2d05b937	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
e8269129-b294-403a-8cee-1bcb6bf9bf49	2024-06-09 18:33:32.529229	2024-06-09 18:33:32.529299	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	72f2924b-b05e-4c8a-a9b4-007b80d2bf12	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
27fd629f-c10f-45fb-a7e6-c50a964a3365	2024-06-09 18:45:42.015904	2024-06-09 18:45:42.015937	Warszawa	Polska	\N	consumer@test.com	test	123456789	LinkedIn	Mazowieckie	consumer	d5e7ec7c-1bfd-40b1-92c4-937d57755abb	86a7ce6d-f1a7-46e7-b856-467b527d73d3	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
95cae3c8-c87c-4e6d-a748-e1fa3837e12a	2024-06-09 18:47:39.544514	2024-06-09 18:47:39.544581	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	7abed66c-c8b4-4099-9b86-da05936512ed	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
a09a0bf4-c446-4c25-98e8-b7d7c6c072e1	2024-06-09 18:54:34.359038	2024-06-09 18:54:34.359087	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	2a4ae06c-4beb-4efd-a07c-8a7fe5713646	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
514bb1e1-e89c-4660-8a99-ce785cc27615	2024-06-09 16:45:32.310342	2025-01-16 21:48:44.584872	Warszawa	Polska	\N	test@test.com	test	123456789	LinkedIn	Mazowieckie 	test	b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	34f069b3-427a-4aad-8468-be59bb4347b4	434e4de6-2422-476d-861c-4c7a37fa8f51	4	\N	\N	\N	\N	\N
38ff6ea2-a041-48e1-a19e-45eef82bbfd5	2024-06-09 18:59:37.761155	2024-06-09 18:59:37.761217	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	bc3b969c-9dc6-4716-9e0d-938d32acf12c	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
ea6b97ab-e0ac-4a5e-8abf-ea8bed97741b	2024-06-09 19:02:37.573636	2024-06-09 19:02:37.573681	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	db430d5f-a373-4ec2-814a-7ab4ccdb4176	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
ec6ce4ad-c46e-4d09-881c-1f1e560ea43c	2024-06-09 19:05:47.628495	2024-06-09 19:05:47.62855	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	dbbc8625-17ae-4a8d-8ddc-d7317c476d1a	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
7d368c11-542c-4719-9c77-1a67ce69ccfd	2024-06-09 19:09:47.431216	2024-06-09 19:09:47.431279	Warszawa	Polska	\N	kafka.test@test.com	Test	123456789	LinkedIn	Mazowieckie	Kafka	baf5832a-a6f7-4a7a-8a1c-1cafb36c81dd	78771afa-64e0-4efe-97f6-9db6bfa02d75	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
37a164ad-7147-4e20-aa59-237674e6ce97	2024-06-10 00:19:02.075571	2024-06-10 00:19:02.076273	Warszawa	Polska	\N	tomasz.nowak@test.com	Tomasz	123456789	Targi Pracy	Mazowieckie	Nowak	b7dea7d3-ca97-4bc9-b101-ed335f5ed433	34fd8e0d-720c-43df-953a-a7dc2bd7da92	434e4de6-2422-476d-861c-4c7a37fa8f51	\N	\N	\N	\N	\N	\N
c822ef1a-7779-4676-bf77-28dae7c12f3f	2024-06-08 16:49:00.957405	2024-06-25 21:23:46.134654	Warsaw	Poland	a64a5494-1eec-455a-8424-9252d0a67d6e	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	\N	\N	1	\N	\N	\N	\N	\N
eaccc143-28b4-4e54-8cdd-5b56462dfb8a	2024-07-19 19:06:57.447976	2024-12-03 11:09:41.406539	Warszawa	Poslak	\N	test@test.com	test	123456789	LinkedIn	Mazowieckie	test	d8e3e074-c0b0-4865-bcae-e45ffd6fc0a6	5d1082e6-7096-4c92-b73f-8891f139f0aa	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	5	function maxArea(height) {\n\n    let left = 0;\n    let right = height.length - 1;\n    let maxarea = 0; \n    while (left < right) { \n        let leftHeight = height[left];\n        let rightHeight = height[right];\n        let minHeight = Math.min(leftHeight, rightHeight);\n        let width = right - left;\n        let area = minHeight * width;\n        if (maxarea < area) maxarea = area;\n        if (leftHeight > rightHeight) {\n            right--;\n        } else {\n            left++;\n        }\n    }\n    return maxarea;\n\n}\n	\N	1	1	23
fa9eb8fe-9a26-4b28-aec4-08fcce196ac8	2024-07-07 18:03:33.585479	2024-07-07 18:03:33.586247	Warszawa	Polska	\N	tester.notification@test.com	Tester	123456789	LinkedIn	Mazowieckie	Notification	4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	fd987f5e-5b5e-4c3c-958a-bb093c810f92	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	0	\N	\N	\N	\N	\N
e24fdc90-df76-4366-85e8-e03e2684649e	2024-07-07 18:06:17.379083	2024-07-07 18:06:17.379125	Warszawa	Polska	\N	test.notifaction@test.com	Test	123456789	LinkedIn	Mazowieckie	Notification	4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	e43fa7da-6f63-418e-aa81-884f9d4ef78e	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	0	\N	\N	\N	\N	\N
ac8881de-d1eb-421a-8025-a0a1494691e1	2024-06-09 18:57:13.985232	2024-11-20 15:44:28.376524	Warsaw	Poland	\N	jan.kowalski@example.com	Jan	123456789	LinkedIn	Mazovia	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	28b37984-3794-4455-a469-dcb750dfe3da	434e4de6-2422-476d-861c-4c7a37fa8f51	4	\N	\N	\N	\N	\N
e724a856-9110-4cec-8745-95665ac0e929	2025-04-21 18:07:13.610371	2025-04-21 18:07:13.610742	Warszawa	Polska	\N	tester10@test.com	Tomasz 	123456789		Mazowieckie	Kowalski	57ab1978-fff7-4d1f-bf00-7d7b98e12146	187d16b9-394e-4e83-a686-e708feceb75d	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	0	\N	\N	\N	\N	\N
b5d8f717-89ca-4a2b-b704-43667f41d541	2024-06-10 11:03:41.626996	2024-07-19 19:06:08.557857	Warszawa	Polska	\N	tomasz.nowak@test.com	Tomasz	123456789	LinkedIn	Mazowieckie	Nowak	4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7	c371af3c-6ca6-4b96-9051-7efe2c848764	434e4de6-2422-476d-861c-4c7a37fa8f51	1	\N	\N	\N	\N	\N
85a970cf-7938-4630-a1af-9f3a4f675bdb	2024-06-09 16:48:16.208742	2025-01-16 16:49:53.622447	Warszawa	Polska	\N	kafka@test.com	test	123456789	LinkedIn	Mazowieckie 	kafka	b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	0b6b51b1-0a0a-44c3-a2f9-e3b34f681216	434e4de6-2422-476d-861c-4c7a37fa8f51	4	testKodu	\N	5	3	30
6a817812-33ad-49a8-b83a-bf3bb5ddb99f	2025-01-21 10:52:09.575852	2025-05-06 02:46:33.199114	Warszawa 	Polska	\N	tst@tst.com	tst	1234567689	Targi Pracy	Mazowieckie	tst	cf6e5e9b-d4b5-4fb1-88e8-2d6d543ac1bc	eb799859-cfd9-4ba5-b2af-86ed24059fe1	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	1	\N	\N	\N	\N	\N
2d941a4f-fced-4061-8d59-7787c816ece1	2025-05-06 02:43:45.694004	2025-05-06 02:43:45.694063	Warszawa	Polska	\N	tester10@test.com	Tomasz	123456789	LinkedIn	Mazowieckie	Kowalski	87660198-4df3-4e78-8f7c-6db6f84d68d4	ceca2a38-1e01-478b-b3f0-90c29409c844	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	0	\N	\N	\N	\N	\N
ca83f739-5118-4ad6-8ba4-5c0c560c593b	2025-06-26 22:14:33.580795	2025-06-26 22:14:33.581276	Warszawa	Polska	\N	tester10@test.com	Tomasz	123456789	LinkedIn	Mazowieckie	Kowalski	776388ad-420d-44c6-ae27-0bd02b23e75e	6f642822-6f18-44a9-9cd7-f008d7cf916c	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	0	\N	\N	\N	\N	\N
7f129a33-4555-47c3-83ab-aeba013a766a	2025-05-06 02:44:29.675382	2025-12-11 18:51:51.725679	Warszawa	Polska	\N	tester10@test.com	Tomasz	123456789		Mazowieckie	Kowalski	b55b8355-af0e-4c70-a3e3-a89a32b9b6a8	a8198c7f-4b9e-4cd9-bfba-6199b09c954c	d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	5	public static int maxArea(int[] height) {\n    int maxWater = 0;\n    int left = 0;\n    int right = height.length - 1;\n    \n    while (left < right) {\n        // Calculate width between lines\n        int width = right - left;\n        // Height is limited by the shorter line\n        int h = Math.min(height[left], height[right]);\n        // Calculate area\n        int area = width * h;\n        // Update maximum if current area is larger\n        maxWater = Math.max(maxWater, area);\n        \n        // Move pointers based on which line is shorter\n        if (height[left] < height[right]) {\n            left++;\n        } else {\n            right--;\n        }\n    }\n    \n    return maxWater;\n}	\N	1	1	19
\.


--
-- Data for Name: task_test_cases; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.task_test_cases (task_id, expected_output, input) FROM stdin;
380ee006-ed9d-483e-817a-69cf3c77d4af	[1,2]	[2,7,11,15],9
380ee006-ed9d-483e-817a-69cf3c77d4af	[1,3]	[2,3,4],6
380ee006-ed9d-483e-817a-69cf3c77d4af	[1,2]	[-1,0],-1
380ee006-ed9d-483e-817a-69cf3c77d4af	[4,5]	[1,2,3,4,4,9],8
380ee006-ed9d-483e-817a-69cf3c77d4af	[3,4]	[1,3,4,5,7,10,11],10
08678c8f-893c-4a8e-aca1-932dc758027d	[7,0,8]	[2,4,3],[5,6,4]
08678c8f-893c-4a8e-aca1-932dc758027d	[0]	[0],[0]
08678c8f-893c-4a8e-aca1-932dc758027d	[8,9,9,9,0,0,0,1]	[9,9,9,9,9,9,9],[9,9,9,9]
08678c8f-893c-4a8e-aca1-932dc758027d	[6,6,4,0,0,0,0,0,0,0,0,1]	[1,0,0,0,0,0,0,0,0,0,0,1],[5,6,4]
08678c8f-893c-4a8e-aca1-932dc758027d	[8,9,9,9,9,1]	[9,9,9,9,9],[9,9,9,9,9]
a61a0706-4141-4699-9a5d-caa290df39e1	3	abcabcbb
a61a0706-4141-4699-9a5d-caa290df39e1	1	bbbbb
a61a0706-4141-4699-9a5d-caa290df39e1	3	pwwkew
a61a0706-4141-4699-9a5d-caa290df39e1	6	abcdef
a61a0706-4141-4699-9a5d-caa290df39e1	6	abcaefgb
72255a6e-de83-4f1a-8077-14ca9fd19084	49	[1,8,6,2,5,4,8,3,7]
72255a6e-de83-4f1a-8077-14ca9fd19084	1	[1,1]
72255a6e-de83-4f1a-8077-14ca9fd19084	16	[4,3,2,1,4]
72255a6e-de83-4f1a-8077-14ca9fd19084	2	[1,2,1]
72255a6e-de83-4f1a-8077-14ca9fd19084	4	[1,2,4,3]
842608ed-ffc6-4a5c-a403-80ab2805068c	[[-1,-1,2],[-1,0,1]]	[-1,0,1,2,-1,-4]
842608ed-ffc6-4a5c-a403-80ab2805068c	[]	[0,1,1]
842608ed-ffc6-4a5c-a403-80ab2805068c	[[0,0,0]]	[0,0,0]
842608ed-ffc6-4a5c-a403-80ab2805068c	[[-2,0,2],[-2,1,1]]	[-2,0,1,1,2]
842608ed-ffc6-4a5c-a403-80ab2805068c	[[-2,1,1]]	[1,2,-2,-1]
d92cf06e-3391-42a9-8555-59b3427fafbc	3	[1,2,5],11
d92cf06e-3391-42a9-8555-59b3427fafbc	-1	[2],3
d92cf06e-3391-42a9-8555-59b3427fafbc	0	[1],0
d92cf06e-3391-42a9-8555-59b3427fafbc	2	[1],2
d92cf06e-3391-42a9-8555-59b3427fafbc	20	[1,2,5],100
00e94b90-d1c0-426c-87c3-92f7e612c64f	true	[2,3,1,1,4]
00e94b90-d1c0-426c-87c3-92f7e612c64f	false	[3,2,1,0,4]
00e94b90-d1c0-426c-87c3-92f7e612c64f	true	[0]
00e94b90-d1c0-426c-87c3-92f7e612c64f	true	[2,0,0]
00e94b90-d1c0-426c-87c3-92f7e612c64f	true	[2,5,0,0]
33e5489b-503f-4b50-93d0-4c2a052f4be7	5	"hit","cog",["hot","dot","dog","lot","log","cog"]
33e5489b-503f-4b50-93d0-4c2a052f4be7	0	"hit","cog",["hot","dot","dog","lot","log"]
33e5489b-503f-4b50-93d0-4c2a052f4be7	2	"a","c",["a","b","c"]
33e5489b-503f-4b50-93d0-4c2a052f4be7	2	"hit","dog",["hot","dog"]
33e5489b-503f-4b50-93d0-4c2a052f4be7	2	"lost","cost",["most","fist","lost","cost","fist"]
8d48c10a-929e-4b70-ad92-2ca113e3f7a6	true	[['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], "ABCCED"
8d48c10a-929e-4b70-ad92-2ca113e3f7a6	true	[['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], "SEE"
8d48c10a-929e-4b70-ad92-2ca113e3f7a6	false	[['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], "ABCB"
8d48c10a-929e-4b70-ad92-2ca113e3f7a6	false	[['A','B'],['C','D']], "ABCD"
8d48c10a-929e-4b70-ad92-2ca113e3f7a6	true	[['a']], "a"
af79235f-0199-43eb-be83-bcb22a3a4949	49	[1,8,6,2,5,4,8,3,7]
5194980f-56e8-4b6a-a277-86bff9e7e2b1	49	[1,8,6,2,4,5,8,3,7]
79650b45-982e-45ce-bdbe-4700e5106388	[[1,4],[2,5],[3,6]]	[[1,2,3],[4,5,6]]
e9a30ca4-9e9e-4f7a-bf84-7f036eee4a33	49	[1,8,6,2,5,4,8,3,7]
70b6cf44-bf74-4172-888d-e1732009d747	49	[1,8,6,2,5,4,8,3,7]
\.


--
-- Data for Name: tasks; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tasks (id, creation_timestamp, update_timestamp, description, submission_id, category, code_scaffold, difficulty, function_name, author, language, input_type, output_type) FROM stdin;
08678c8f-893c-4a8e-aca1-932dc758027d	2024-07-01 20:08:06.030412	2024-07-02 19:24:19.353698	Dane są dwie niepuste listy powiązane reprezentujące dwie liczby całkowite. Cyfry są przechowywane w odwrotnej kolejności, a każdy węzeł zawiera pojedynczą cyfrę. Dodaj te dwie liczby i zwróć sumę jako listę powiązaną. Przykład: Dla `l1 = [2,4,3]` i `l2 = [5,6,4]`, wynik to `[7,0,8]` (ponieważ `342 + 465 = 807`).	\N	Linked List	function addTwoNumbers(l1, l2) {\n    // Implementacja\n}	Średni	\N	admin	\N	\N	\N
8d48c10a-929e-4b70-ad92-2ca113e3f7a6	2024-07-02 15:34:14.102966	2024-07-02 19:22:01.896623	Dane są plansza `board` i słowo `word`, zwróć `true` jeśli `word` istnieje w planszy. Słowo może być skonstruowane z liter sąsiadujących poziomo lub pionowo komórek, a każda litera może być użyta tylko raz.	\N	Backtracking	function exist(board, word) {\n    // Implementacja\n}	Średni	\N	admin	\N	\N	\N
d92cf06e-3391-42a9-8555-59b3427fafbc	2024-07-02 15:30:51.931786	2024-07-02 19:24:29.006043	Dane są liczby całkowite `coins` reprezentujące różne nominały monet i liczba całkowita `amount` reprezentująca łączną sumę. Zwróć najmniejszą liczbę monet, której suma daje `amount`. Jeśli nie można tego zrobić, zwróć `-1`.	\N	Dynamic Programming	function coinChange(coins, amount) {\n    // Implementacja\n}	Trudny	\N	admin	\N	\N	\N
72255a6e-de83-4f1a-8077-14ca9fd19084	2024-07-01 20:08:30.003861	2024-07-03 18:05:09.335937	Dany jest `n` długości `height` tablicy liczb całkowitych. Są `n` pionowe linie narysowane wzdłuż osi x, gdzie dwa punkty końcowe `i-tej` linii to `(i, 0)` i `(i, height[i])`. Znajdź dwie linie, które razem z osią x tworzą pojemnik, który może zawierać najwięcej wody. Zwróć maksymalną ilość wody, jaką może przechować pojemnik. Przykład: Dla `height = [1,8,6,2,5,4,8,3,7]`, wynik to `49`.	\N	Array	function maxArea(height) {\n    // Implementacja\n}	Średni	maxArea	admin	\N	\N	\N
a61a0706-4141-4699-9a5d-caa290df39e1	2024-07-01 20:08:19.961377	2024-07-02 19:23:48.45162	Dany jest łańcuch `s`, znajdź długość najdłuższego podciągu bez powtarzających się znaków. Przykład: Dla `s = "abcabcbb"`, wynik to `3` (podciąg to "abc").	\N	String	function lengthOfLongestSubstring(s) {\n    // Implementacja\n}	Średni	\N	admin	\N	\N	\N
33e5489b-503f-4b50-93d0-4c2a052f4be7	2024-07-02 15:32:18.859547	2024-07-02 19:24:04.400579	Dane są dwa słowa `beginWord` i `endWord` oraz słownik `wordList`, zwróć najkrótszą transformację sekwencji z `beginWord` do `endWord`, jeśli taka istnieje. Każda transformacja musi istnieć w `wordList`.	\N	Graph	function ladderLength(beginWord, endWord, wordList) {\n    // Implementacja\n}	Trudny	\N	admin	\N	\N	\N
842608ed-ffc6-4a5c-a403-80ab2805068c	2024-07-01 20:08:36.980847	2024-07-02 19:24:24.531416	Dane są liczby całkowite `nums`, zwróć wszystkie trójki `[nums[i], nums[j], nums[k]]` takie, że `i != j`, `i != k`, i `j != k`, oraz `nums[i] + nums[j] + nums[k] == 0`. Rozwiązanie nie powinno zawierać zduplikowanych trójek. Przykład: Dla `nums = [-1,0,1,2,-1,-4]`, wynik to `[[-1,-1,2],[-1,0,1]]`.	\N	Array	function threeSum(nums) {\n    // Implementacja\n}	Średni	\N	admin	\N	\N	\N
00e94b90-d1c0-426c-87c3-92f7e612c64f	2024-07-02 15:31:23.648103	2024-07-03 18:19:14.380573	Dane są liczby całkowite `nums`, zwróć `true` jeśli możesz osiągnąć ostatni indeks zaczynając od pierwszego indeksu. Każdy element w tablicy reprezentuje maksymalną długość skoku z tej pozycji.	\N	Greedy	function canJump(nums) {\n    // Implementacja\n}	Średni	canJump	admin	\N	\N	\N
380ee006-ed9d-483e-817a-69cf3c77d4af	2024-07-01 20:07:14.441408	2024-07-03 18:19:27.415944	Dane są liczby całkowite `numbers` w tablicy, która jest posortowana rosnąco. Znajdź dwie liczby, które dodane dają określoną wartość docelową. Indeksy tych dwóch liczb to `index1` i `index2` gdzie `1 <= index1 < index2 <= numbers.length`. Przykład: Dla `numbers = [2,7,11,15]` i `target = 9`, wynik to `[1,2]` (ponieważ `numbers[0] + numbers[1] = 2 + 7 = 9`).	\N	Array	function twoSum(numbers, target) {\n    // Implementacja\n}	Średni	twoSum	admin	\N	\N	\N
af79235f-0199-43eb-be83-bcb22a3a4949	2025-01-16 18:14:20.736031	2025-01-16 18:14:20.736255	Dany jest `n` długości `height` tablicy liczb całkowitych. Są `n` pionowe linie narysowane wzdłuż osi x, gdzie dwa punkty końcowe `i-tej` linii to `(i, 0)` i `(i, height[i])`. Znajdź dwie linie, które razem z osią x tworzą pojemnik, który może zawierać najwięcej wody. Zwróć maksymalną ilość wody, jaką może przechować pojemnik. Przykład: Dla `height = [1,8,6,2,5,4,8,3,7]`, wynik to `49`.\n	\N	Array	class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n    }\n};	Łatwy	maxArea	google_account	54	\N	\N
5194980f-56e8-4b6a-a277-86bff9e7e2b1	2024-12-03 11:08:27.862671	2025-01-28 21:21:01.855594	Dany jest `n` długości `height` tablicy liczb całkowitych. Są `n` pionowe linie narysowane wzdłuż osi x, gdzie dwa punkty końcowe `i-tej` linii to `(i, 0)` i `(i, height[i])`. Znajdź dwie linie, które razem z osią x tworzą pojemnik, który może zawierać najwięcej wody. Zwróć maksymalną ilość wody, jaką może przechować pojemnik. Przykład: Dla `height = [1,8,6,2,5,4,8,3,7]`, wynik to `49`.	\N	Array	function maxArea(height) {\\n    // Implementacja\\n}	Średni	maxArea	google_account	\N	\N	\N
70b6cf44-bf74-4172-888d-e1732009d747	2025-01-16 17:30:33.650575	2025-06-26 22:20:13.558873	Dany jest `n` długości `height` tablicy liczb całkowitych. Są `n` pionowe linie narysowane wzdłuż osi x, gdzie dwa punkty końcowe `i-tej` linii to `(i, 0)` i `(i, height[i])`. Znajdź dwie linie, które razem z osią x tworzą pojemnik, który może zawierać najwięcej wody. Zwróć maksymalną ilość wody, jaką może przechować pojemnik. Przykład: Dla `height = [1,8,6,2,5,4,8,3,7]`, wynik to `49`.	\N	Array	public static int maxArea(int[] height) {\n    \n}	Łatwy	maxArea	google_account	62	array	number
e9a30ca4-9e9e-4f7a-bf84-7f036eee4a33	2025-01-21 10:40:08.905244	2025-05-04 17:53:22.893853	Dany jest `n` długości `height` tablicy liczb całkowitych. Są `n` pionowe linie narysowane wzdłuż osi x, gdzie dwa punkty końcowe `i-tej` linii to `(i, 0)` i `(i, height[i])`. Znajdź dwie linie, które razem z osią x tworzą pojemnik, który może zawierać najwięcej wody. Zwróć maksymalną ilość wody, jaką może przechować pojemnik. Przykład: Dla `height = [1,8,6,2,5,4,8,3,7]`, wynik to `49`.	\N	Array	class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        int maxWater = 0;\n        int left = 0;\n        int right = height.size() - 1;\n        \n        while (left < right) {\n            // Calculate width between lines\n            int width = right - left;\n            // Height is limited by the shorter line\n            int h = min(height[left], height[right]);\n            // Calculate area\n            int area = width * h;\n            // Update maximum if current area is larger\n            maxWater = max(maxWater, area);\n            \n            // Move pointers based on which line is shorter\n            if (height[left] < height[right]) {\n                left++;\n            } else {\n                right--;\n            }\n        }\n        \n        return maxWater;\n    }\n};	Łatwy	maxArea	google_account	54	array	number
79650b45-982e-45ce-bdbe-4700e5106388	2025-05-04 17:56:57.081883	2025-05-06 02:40:03.885331	Valid Anagram	\N	Array	public static int[][] transpose(int[][] matrix) {\n        int rows = matrix.length;\n        int cols = matrix[0].length;\n        int[][] result = new int[cols][rows];\n        for (int r = 0; r < rows; r++) {\n            for (int c = 0; c < cols; c++) {\n                result[c][r] = matrix[r][c];\n            }\n        }\n        return result;\n    }	Łatwy	transpose	google_account	62	matrix	matrix
\.


--
-- Data for Name: timers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.timers (submission_id, end_time) FROM stdin;
eaccc143-28b4-4e54-8cdd-5b56462dfb8a	1733224181
7f129a33-4555-47c3-83ab-aeba013a766a	1765479111
d50f6802-e39b-497f-8d8c-6af0ae79cced	1737052508
1900efc1-88d5-47d6-ae4e-fec05363e110	1737630062
c3db60c3-bb21-4937-9f93-0dd9859397a5	1745017678
ce267fab-d2c5-415e-b7dc-441bd9f1ba94	1745018268
3517fa6e-eb78-43f2-89fd-b9b4e2629cda	1746495678
\.


--
-- Data for Name: user_favorites; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.user_favorites (user_id, job_id) FROM stdin;
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	b55b8355-af0e-4c70-a3e3-a89a32b9b6a8
434e4de6-2422-476d-861c-4c7a37fa8f51	4903b19c-62f2-46fb-aa57-ebd8cf0ca1c7
434e4de6-2422-476d-861c-4c7a37fa8f51	baf5832a-a6f7-4a7a-8a1c-1cafb36c81dd
434e4de6-2422-476d-861c-4c7a37fa8f51	48902f65-0b5e-41d8-b028-b407fca05e02
434e4de6-2422-476d-861c-4c7a37fa8f51	e4d0a86a-eceb-40ad-b2f2-5fd1f3e12990
\.


--
-- Data for Name: user_submissions; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.user_submissions (user_id, submission_id) FROM stdin;
d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	eaccc143-28b4-4e54-8cdd-5b56462dfb8a
d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	6a817812-33ad-49a8-b83a-bf3bb5ddb99f
d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	ce267fab-d2c5-415e-b7dc-441bd9f1ba94
434e4de6-2422-476d-861c-4c7a37fa8f51	ac8881de-d1eb-421a-8025-a0a1494691e1
d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	23423dba-dcdc-45ed-a4de-35a1156930fb
d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	2d941a4f-fced-4061-8d59-7787c816ece1
d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	7f129a33-4555-47c3-83ab-aeba013a766a
d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	ca83f739-5118-4ad6-8ba4-5c0c560c593b
434e4de6-2422-476d-861c-4c7a37fa8f51	7d368c11-542c-4719-9c77-1a67ce69ccfd
434e4de6-2422-476d-861c-4c7a37fa8f51	37a164ad-7147-4e20-aa59-237674e6ce97
434e4de6-2422-476d-861c-4c7a37fa8f51	b5d8f717-89ca-4a2b-b704-43667f41d541
8d0b9243-9cc4-44e1-9911-0b65cad928f6	1900efc1-88d5-47d6-ae4e-fec05363e110
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users (id, creation_timestamp, update_timestamp, active, email, password, role, about_me, address, city, country, first_name, last_name, phone_number, postal_code, profile_picture, username, company_name, company_nip, company_description, company_location, region) FROM stdin;
b7c39576-9eb9-48ba-a4fb-6e63ebdd4fde	2024-05-10 17:11:16.013313	2024-05-10 17:11:16.013817	\N	admin@gmail.com	$2a$10$2529eBq3R6Y41t03Mku2I.2Nh3W0p25lt.s.85mG0kiAvxI4bsAHa	ADMIN	\N	\N	\N	\N	\N	\N	\N	\N	\N	admin	\N	\N	\N	\N	\N
3f9e7a30-1d10-430d-9e58-f049177515dc	2024-05-24 20:00:40.636642	2024-05-24 20:00:40.636702	ACTIVE	tester1@test.cpm	$2a$10$gjxlDEV4l/sh20PSKzkGMOrlc3jpYcg4.sjH502QFwCPm/0tueDY.	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	tester1	\N	\N	\N	\N	\N
d3d0e9ac-3c49-456e-8b99-64dbcf0cabe2	2024-05-26 15:38:32.538119	2024-05-26 18:28:49.546202	ACTIVE	tester5@test.com	test123456	USER	Tester 5 About Me	Marszalkowska 15	Warsaw	Poland	tester5firstName	tester5lastName	123456789	00-577	https://e7.pngegg.com/pngimages/799/987/png-clipart-computer-icons-avatar-icon-design-avatar-heroes-computer-wallpaper-thumbnail.png	tester5-modified	\N	\N	\N	\N	\N
c44748db-72c4-48c6-a967-55f083014f47	2024-05-26 15:41:00.847726	2024-05-26 18:36:41.747097	ACTIVE	tester6@test.com	test123456	USER	Tester 5 About Me	Marszalkowska 15	Warsaw	Poland	tester5firstName	tester5lastName	123456789	00-577	https://e7.pngegg.com/pngimages/799/987/png-clipart-computer-icons-avatar-icon-design-avatar-heroes-computer-wallpaper-thumbnail.png	tester6-modified	\N	\N	\N	\N	\N
15e824cb-2b14-4c02-9802-f4f6c292ca75	2024-05-24 18:21:09.660797	2024-05-27 00:35:49.522366	ACTIVE	test@test.com		USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	12tester	\N	\N	\N	\N	\N
434e4de6-2422-476d-861c-4c7a37fa8f51	2024-05-30 15:37:14.773293	2025-05-06 02:39:38.333523	ACTIVE	google@test.com	$2a$10$3GN88pQUtQn.DEOEvkgom.yGS3vCAmpzf4nOzSPIYTK8Exhj32cCy	USER	Working at Google as a software engineer.	1600 Amphitheatre Parkway	Mountain View	USA	John	Doe	+1-123-456-7890	94043	https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png	google_account	Google	1234567890	To jest opis Firmy Google.	Mountain View	Washington
50412dfb-1940-4ccc-b39a-2cf6c85c8973	2024-05-30 15:46:15.680489	2024-05-31 01:27:47.910683	ACTIVE	netflix@test.com	$2a$10$vBX6XSORBXJhVL4Vvofwr.SDzlPP9m0eEmai7Xo9Tdq7crm8xKcYu	USER	Working at Netflix as a data analyst.	100 Winchester Circle	Los Gatos	USA	Emily	Johnson	+1-555-666-7777	95032	https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456	netflix_account	Netflix	1234567890	To jest opis Firmy Netflix.	Los Gatos	\N
b86e51f3-271f-4b9f-938f-5dd0049d0b5f	2024-05-26 15:44:16.131912	2024-05-27 00:19:29.665422	ACTIVE	tester7@test.com	$2a$10$PuSTOPt9VQ1C4nNA4VDBwe5KCdiRrHaVNlRJ.o9Pxor648.od6M82	USER	Tester 5 About Me	Marszalkowska 15	Poznan	Poland	tester5firstName	tester5lastName	123456789	00-577	https://e7.pngegg.com/pngimages/799/987/png-clipart-computer-icons-avatar-icon-design-avatar-heroes-computer-wallpaper-thumbnail.png	tester7-modified	\N	\N	\N	\N	\N
18dc5c55-60c0-47a9-8006-b3a91c1016bc	2024-05-24 20:06:06.886951	2024-05-27 00:57:00.434596	ACTIVE	tester2@test.com	$2a$10$vAJS52Yp2U6BHSh2Vb67Vek2vckxGhx/lfBiYttROEJ0g6DF4Rysu	USER	\N	\N	\N	\N	testowy	testowe nazwisko	\N	\N	\N	tester2	\N	\N	\N	\N	\N
dd93450d-c69d-4e1b-856a-6e8ca2c203d8	2024-07-20 17:48:27.486259	2024-07-20 17:48:27.486316	ACTIVE	newuser1721490507374@example.com	$2a$10$VicbvhQVBkphjSoAeFmo6.W0.IMC3Pz/5u5P6sUlw3jI8/Peo3kaG	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721490507374	\N	\N	\N	\N	\N
36503059-43fa-4698-826d-977d822b55f6	2024-05-24 21:47:46.489771	2024-05-27 01:01:05.252698	ACTIVE	tester4@test.com	$2a$10$x4ozF5/mpJw.3.wsNhMAzuUm5dur3OUUskVMJ1F4pgH5bmB4vxhMC	USER	\N	\N	\N	USA	\N	\N	\N	\N	\N	tester4	\N	\N	\N	\N	\N
bf881b25-1254-4208-84d9-b04fbb286989	2024-07-20 17:38:37.856754	2024-07-20 17:38:37.857487	ACTIVE	newuser@example.com	$2a$10$4eEvlZV5X5WbrnN4I/LOnu0f8trtBIIi6wTgyGJmas2kkDlx0yQpu	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser	\N	\N	\N	\N	\N
87a9531a-c398-447e-9320-d73fd200e4d0	2024-05-26 15:56:12.872364	2024-05-27 19:49:11.370431	ACTIVE	tester12@test.com	$2a$10$XatSRNbVyd4gWDF3S0/IvuRdx9fc.X2b8c3bX4gJ1HXCpSJ6KLN/6	USER	\N	\N	\N	\N	Tester12 Imie	Tester12 Nazwisko	\N	\N	\N	tester12	\N	\N	\N	\N	\N
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	2024-05-30 15:45:29.95999	2024-05-31 01:27:25.891903	ACTIVE	amazon@test.com	$2a$10$LDswDSc0k2UV.8hcmKTKqO4V2Omqbqs92aLmHyXsTMw1IL1ycn4qG	USER	Working at Amazon as a product manager.	410 Terry Avenue North	Seattle	USA	Jane	Smith	+1-987-654-3210	98109	https://www.shutterstock.com/image-vector/amazon-initial-logo-isolated-white-600nw-2272856739.jpg	amazon_account	Amazon	1234567890	To jest opis Firmy Amazon.	Seattle	\N
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	2024-05-30 15:47:08.268794	2024-05-31 01:27:02.540361	ACTIVE	meta@test.com	$2a$10$sUL9QMlUjc2Btftg5zLqjuP6tHjCiFKSmMAluonEvR23tOtLSPYVG	USER	Working at Meta as a project manager.	1 Hacker Way	Menlo Park	USA	Michael	Brown	+1-444-555-6666	94025	https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png	meta_account	Meta	1234567890	To jest opis Firmy Meta.	Menlo Park	\N
7d9ea945-b4a1-4f23-8226-a2d4dce5a98d	2024-07-20 17:40:38.958161	2024-07-20 17:40:38.958221	ACTIVE	testuser@example.com	$2a$10$c0x5YN5FebMP7LwpWwekkuh5.yGVRkFnDSzgdkKE7INHAPa4uXkYG	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	testuser	\N	\N	\N	\N	\N
814c0bf6-fee1-47b8-b3ff-73460c7a1b40	2024-07-20 17:43:58.284052	2024-07-20 17:43:58.284067	ACTIVE	newuser1721490238177@example.com	$2a$10$L6xArMW0Vx1wrFMkMwTPwuKr76Ze1k23U83usacwVen1rR6sh7fny	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721490238177	\N	\N	\N	\N	\N
dc45e7e6-d687-40be-86ca-dcb1bc6a1c4a	2024-07-20 17:45:31.560995	2024-07-20 17:45:31.561058	ACTIVE	testuser_2a6331ea-3661-4034-87a6-67157bfb70f6@example.com	$2a$10$YmuuNc2qqQWbj8eHHqDEu.STGGDQEj1rTcyOJQG6G1OkaZdqwzdOq	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	testuser_2a6331ea-3661-4034-87a6-67157bfb70f6	\N	\N	\N	\N	\N
14ff34a8-f9bc-47bf-bb85-8d0d5ccac173	2024-07-20 17:45:31.890298	2024-07-20 17:45:31.890313	ACTIVE	newuser1721490331784@example.com	$2a$10$sTgsI8ycOc9iJebaQz2R2.IPQZ4YzR5RwAsgjXJ3EMNa.UjtrKzZi	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721490331784	\N	\N	\N	\N	\N
baa74af2-afb0-48a9-8371-130a59c5dbca	2024-07-20 17:50:46.544053	2024-07-20 17:50:46.544106	ACTIVE	newuser1721490646426@example.com	$2a$10$FsHvWDqw4qRS.yPMk2atTOvGMEEPbgHvuLnfeHLV60RdRvp9qR42y	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721490646426	\N	\N	\N	\N	\N
e56f98e3-74af-4a34-90fd-203d9a1d0907	2024-07-20 18:24:21.59659	2024-07-20 18:24:21.59665	ACTIVE	newuser1721492661491@example.com	$2a$10$MCTL7OaRft0R.maXjzfQo.9umoR46TH4.whpmGuIKMIWiOgxTnhsu	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721492661491	\N	\N	\N	\N	\N
b952d644-ff47-4b23-9e2b-4fb6b6f02864	2024-07-20 18:25:43.13643	2024-07-20 18:25:43.136503	ACTIVE	newuser1721492743023@example.com	$2a$10$q2b3XGAfkkaokOH/ZskVD.f3Hi.TDDFgxlC/L0cbTFJPdqHXyWEAW	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721492743023	\N	\N	\N	\N	\N
108bf252-3935-41a3-be6b-f0dd7da88466	2024-07-20 23:38:53.348373	2024-07-20 23:38:53.348625	ACTIVE	updateuser1721511533199@example.com	$2a$10$MlIYv4c1By/Q1ETI1JQ6k.4kfF3YqMJxH8VGeyQiCMiLtNqRmmhey	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	updateuser1721511533199	\N	\N	\N	\N	\N
d028449f-8c28-4b07-933b-7c73b6cccfe7	2024-07-20 23:38:53.482275	2024-07-20 23:38:53.482292	ACTIVE	newuser1721511533397@example.com	$2a$10$GLEy4rHHthYDyzuklKid3eoSypyzer.fjpLNDqnxCsbhTKknhln7q	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721511533397	\N	\N	\N	\N	\N
1ed60530-5929-4b8e-887e-26b34232813a	2024-07-20 23:38:53.572386	2024-07-20 23:38:53.572402	ACTIVE	deleteuser1721511533492@example.com	$2a$10$2llqF1wiO7V4.is9Da3hdulj/0jLRImSm2Sl45u4/mIloqrfzvzw.	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	deleteuser1721511533492	\N	\N	\N	\N	\N
91956b42-056f-407d-9933-ef41102bc048	2024-07-20 23:45:21.615606	2024-07-20 23:45:21.615905	ACTIVE	updateuser1721511921468@example.com	$2a$10$WuEOD2qVrHDlVfdqSMTrOuIJhGAA/HNji0rIxrRZWsHNFItCuz/nG	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	updateuser1721511921468	\N	\N	\N	\N	\N
d6a9db84-8e67-4b5a-9bc4-b12ef1b259d2	2024-05-26 15:52:02.513369	2025-05-06 02:41:15.548	ACTIVE	tester10@test.com	$2a$10$TdD7/zYzlviG9G1.aBpGuupx.qKOdt7fSnG3Ine4bGxY0RNCnQ8wu	USER	\N	\N	Warszawa	Polska	Tomasz	Kowalski	123456789	\N	\N	tester10	\N	\N	\N	\N	Mazowieckie
65f8cb14-1463-4acb-b2cd-59a9982156cd	2024-07-20 23:45:21.753564	2024-07-20 23:45:21.753583	ACTIVE	newuser1721511921673@example.com	$2a$10$CL3iGD9CDwzxvQuAFRLM9ON3pPuq5zv4OBRMtGjLYU44ho7rNRFlC	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721511921673	\N	\N	\N	\N	\N
e0ad1e06-37f3-4e9d-95e0-5318b914f272	2024-07-20 23:45:21.854575	2024-07-20 23:45:21.85459	ACTIVE	deleteuser1721511921774@example.com	$2a$10$0hPw6yCGigst5c9aPEVaUOmGDbWG8emVjcRnoniyKZaCaYj4G37ou	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	deleteuser1721511921774	\N	\N	\N	\N	\N
fad5f492-2cdc-4d80-8d11-c9c3c0f7eaa5	2024-07-21 00:01:43.05967	2024-07-21 00:01:43.109357	ACTIVE	adminuser1721512902863@example.com	$2a$10$pa5Li7oNeFw/LUhPr/SL9u5ZItBpi9VYewFVgxkimE7WRlv0ytCbu	ADMIN	\N	\N	\N	\N	\N	\N	\N	\N	\N	adminuser1721512902863	\N	\N	\N	\N	\N
fd4d8bcf-f38b-4523-b3fd-b02afe26f45b	2024-07-21 00:01:43.323378	2024-07-21 00:01:43.323395	ACTIVE	updateuser1721512903242@example.com	$2a$10$GQA0vH9wepeVMlAE9RKNIu44nHNdWeNBlOQ3yKMipCUV3SEs4Iia.	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	updateuser1721512903242	\N	\N	\N	\N	\N
61b9f56b-f713-4ac1-9168-012a5c6bbbba	2024-07-21 00:01:43.425542	2024-07-21 00:01:43.425568	ACTIVE	newuser1721512903345@example.com	$2a$10$zKjfOCS8k1gty6Yp7ahNPuLpou7zZsDrRmFPf/zqqadaP.wtq/ndi	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721512903345	\N	\N	\N	\N	\N
19a72df0-063a-4215-a47e-4a6e0d49c4ab	2024-07-21 00:01:43.516734	2024-07-21 00:01:43.516749	ACTIVE	deleteuser1721512903435@example.com	$2a$10$dFnarxTQHH5qHpgFOiKVfel2FTuuChmS/KCynZHFV/FVAw.YV6jZq	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	deleteuser1721512903435	\N	\N	\N	\N	\N
3b25c301-7dd6-4937-a14b-d5722e1f814d	2024-07-21 00:05:05.801949	2024-07-21 00:05:05.802328	ACTIVE	adminuser1721513105609@example.com	$2a$10$mD5RRzQ7MkECDAMhNaSzPudSDRc7V1zs0MX.eh2i5c1AXRAJrraLC	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	adminuser1721513105609	\N	\N	\N	\N	\N
8c661e1f-11e8-43e8-ab82-93684a20919c	2024-07-21 00:05:06.27752	2024-07-21 00:05:06.277538	ACTIVE	updateuser1721513106196@example.com	$2a$10$RbMOgjEdjZEHK/DBM.814.w69RDdsrQfNj0l9C1x.uaT4elcqKYeC	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	updateuser1721513106196	\N	\N	\N	\N	\N
aeff406d-e423-4c34-b0e9-334eec5fcc5d	2024-07-21 00:05:06.385028	2024-07-21 00:05:06.385043	ACTIVE	newuser1721513106304@example.com	$2a$10$fEu/8emJP8C7OdaPQe.6puebHkOV3RiZQHaOL3ZeYmF06Az5/y9i6	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721513106304	\N	\N	\N	\N	\N
53c2165b-f020-479b-b5ca-ee79228d7fbd	2024-07-21 00:05:06.476731	2024-07-21 00:05:06.476748	ACTIVE	deleteuser1721513106392@example.com	$2a$10$ydxBQYhtTWtJrbv3fSVeFey3CF12SxIVv1U/plSAxbTz5G62syr3y	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	deleteuser1721513106392	\N	\N	\N	\N	\N
ace12098-edb8-4a34-9b9b-793b27550fca	2024-07-21 00:08:20.969545	2024-07-21 00:08:20.969864	ACTIVE	adminuser1721513300768@example.com	$2a$10$LQHqnsMuQr/gag1IDWlSwu5TzkdruW/UDqjofB.ohHJHuWFkgVKLy	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	adminuser1721513300768	\N	\N	\N	\N	\N
e41f49a3-ff40-4374-8fd0-3283569543c9	2024-07-21 01:15:31.996588	2024-07-21 01:15:31.996649	ACTIVE	newuser1721517331856@example.com	$2a$10$KzMjh7foCRMjwNhjwsKJsuyq4sPIrNx1aEq1iO13eOS9tQsqGFGRy	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721517331856	\N	\N	\N	\N	\N
e429ffb9-75c3-408c-bb49-f74be33dad8f	2024-07-21 01:17:26.640681	2024-07-21 01:17:26.640741	ACTIVE	newuser1721517446544@example.com	$2a$10$qgP8x1mU.0HuJm9HB1o.SuJQytSuKg/iMMW.xF7xy33wi/TyIP0De	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721517446544	\N	\N	\N	\N	\N
4fb21c51-d0a9-4ce7-9e92-2973214024c0	2024-07-21 01:17:44.922383	2024-07-21 01:17:44.922459	ACTIVE	newuser1721517464817@example.com	$2a$10$rQ5Ji9v.PTmrHu0HMx9zheg8fJrDvFIUxd8fLvcSDqPECrilZhzYm	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721517464817	\N	\N	\N	\N	\N
f796f18e-1229-4f57-a730-91aebd241cf4	2024-07-21 01:19:24.282539	2024-07-21 01:19:24.282848	ACTIVE	updateuser1721517564127@example.com	$2a$10$fRdop2.mvBGQpDBZZ0e3Pursk3qPDoCrnHN34Qs4R7WHNJtklmrIO	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	updateuser1721517564127	\N	\N	\N	\N	\N
8992f7a8-1ebf-4e5c-a7cc-a2f86256505e	2024-07-21 01:19:24.474171	2024-07-21 01:19:24.474184	ACTIVE	newuser1721517564398@example.com	$2a$10$DyCXwgobUgaRadJIcSlyROiRWeBatWhk/PfJ9Xch4rHjrMfATu5cS	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721517564398	\N	\N	\N	\N	\N
c7d5f288-7e17-46af-ada0-ecf7ccd8eef9	2024-07-21 01:19:24.557233	2024-07-21 01:19:24.568474	INACTIVE	deleteuser1721517564482@example.com	$2a$10$p8sshIeP7aiZxrHwtv5ix.0jvzT.3JVIhUfngICd1a7PRtOoqn/Hu	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	deleteuser1721517564482	\N	\N	\N	\N	\N
85aaa1b7-bd82-4a15-9473-b1373e08ff84	2024-07-21 01:24:38.594786	2024-07-21 01:24:38.595052	ACTIVE	updateuser1721517878443@example.com	$2a$10$1PHi0ZU.9HSmTpjsUO9CVelTgMYIHW9WpjRTOlQw5C.ArzORQozeC	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	updateuser1721517878443	\N	\N	\N	\N	\N
6e1aeced-f94a-4c8f-9448-3adf87acf1da	2024-07-21 01:28:13.601133	2024-07-21 01:28:13.654433	ACTIVE	updateuser1721518093430@example.com	$2a$10$ax.nPysXROZwFgJMV4gMze5dtJtwmW/WnCOXGOEDxU1bVn4UB8A1W	USER	Working at Microsoft as a software developer.	One Microsoft Way	Redmond	USA	Sarah	Williams	+1-222-333-4444	98052	test_profile_picture	updateuser1721518093430	\N	\N	\N	\N	\N
0b6d5e49-e6a3-4b33-94c6-019dd466ad7b	2024-07-21 01:28:37.279198	2024-07-21 01:28:37.306467	ACTIVE	updateuser1721518117146@example.com	$2a$10$Nfh2E0MReLqQi2bg1VtDWOZnte/ykLSYVEEu2zKUItT5ZZ32gX33a	USER	Working at Microsoft as a software developer.	One Microsoft Way	Redmond	USA	Sarah	Williams	+1-222-333-4444	98052	test_profile_picture	updateuser1721518117146	\N	\N	\N	\N	\N
099d5287-5675-4ddc-9fbb-2330b8dd2d7c	2024-07-21 01:28:37.397527	2024-07-21 01:28:37.397543	ACTIVE	newuser1721518117321@example.com	$2a$10$uOxvOTXx5.rP3l4IjD6h0e9QaObdRLK2ah6y/Mj1WwCKxwCIh/Y5e	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721518117321	\N	\N	\N	\N	\N
08eab33f-b3f7-4a4f-a7e1-5ae50af29421	2024-07-21 01:28:37.482109	2024-07-21 01:28:37.492285	INACTIVE	deleteuser1721518117406@example.com	$2a$10$Kgme5yBXEqUASuVF0iXHz.weE0grp6A22pvJqqiPf58B7c0Rfqu/C	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	deleteuser1721518117406	\N	\N	\N	\N	\N
a00fc485-a69a-428f-9736-12a388a0596a	2024-07-21 01:29:27.129469	2024-07-21 01:29:27.129527	ACTIVE	newuser1721518167035@example.com	$2a$10$/9nkP4P.3wWKW/.KqBwh/e/V8035xLK//pjsy0eBEAhJlYnSwkjCO	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721518167035	\N	\N	\N	\N	\N
15c5670c-4e1a-402a-8169-98ad758769f0	2024-07-21 01:30:18.605449	2024-07-21 01:30:18.605547	ACTIVE	newuser1721518218503@example.com	$2a$10$eL2rdHG6w3j8/KKvlzPrZOdBACetwCppc/2YbX6Pa0lbaN18Mbew6	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721518218503	\N	\N	\N	\N	\N
1da19b9b-420d-4f6f-804c-0a6ec58c6cfd	2024-07-21 01:30:34.556395	2024-07-21 01:30:34.582988	ACTIVE	updateuser1721518234417@example.com	$2a$10$B7H7f1nLBT/M6yE.C6nbzOXAcXjh6adWuA/2SojTFP.626nv.BbLe	USER	Working at Microsoft as a software developer.	One Microsoft Way	Redmond	USA	Sarah	Williams	+1-222-333-4444	98052	test_profile_picture	updateuser1721518234417	\N	\N	\N	\N	\N
eafd530a-ce48-4c85-bcc4-ea66c1911eea	2024-07-21 01:30:34.671564	2024-07-21 01:30:34.671578	ACTIVE	newuser1721518234594@example.com	$2a$10$Jx44jId3fxVMWpy/GNQ2DuxkpnLjbJ7yC/FCjnAlYUIlqzWEQ6kXG	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1721518234594	\N	\N	\N	\N	\N
0db93de3-b944-4c57-bc7a-7a806af02b03	2024-07-21 01:30:34.752959	2024-07-21 01:30:34.764544	INACTIVE	deleteuser1721518234677@example.com	$2a$10$7polMMPv/jCk7vBVLnYUj.JcCDS/IzHubymObDGlPFcRehR3us0lG	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	deleteuser1721518234677	\N	\N	\N	\N	\N
806370b0-82ee-4d7c-80be-139546905c68	2024-05-30 15:47:56.797465	2024-05-31 01:23:56.455034	ACTIVE	microsoft@test.com	$2a$10$VHxPLQZBDnZ3lrlNZLPKzuptCE10FrHtj4CUK8jjZ.z8rMGs0YdwK	ADMIN	Working at Microsoft as a software developer.	One Microsoft Way	Redmond	USA	Sarah	Williams	+1-222-333-4444	98052	https://miro.medium.com/v2/resize:fit:1400/1*MxZpRFN3hnZrCC05s1q73A.png	microsoft_account	Microsoft	1234567890	To jest opis Firmy Microsoft.	Redmond	\N
8d0b9243-9cc4-44e1-9911-0b65cad928f6	2025-01-21 11:15:30.569701	2025-01-21 11:15:30.570845	ACTIVE	tester30@test.com	$2a$10$aylrraygmQtZf/ppu0XaVee.pNfB6S0GKE11o.L.SzIVnZLV/o78.	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	tester30	\N	\N	\N	\N	\N
33f13589-3732-4f9e-a240-0cbf80ae0502	2025-12-02 20:41:32.211901	2025-12-02 20:41:32.243481	ACTIVE	updateuser1764704492049@example.com	$2a$10$0JXeGeLHgLKnAN6eHkJi4eKqfIbtAuEIiCbPO6/bQrtoOBaW5BSca	USER	\N	\N	Redmond	USA	Sarah	Williams	+1-222-333-4444	\N	test_profile_picture	updateuser1764704492049	\N	\N	\N	\N	Washington
8e13fdfc-0d35-4e83-94fc-65833bac18ca	2025-12-02 20:41:32.349234	2025-12-02 20:41:32.349252	ACTIVE	newuser1764704492259@example.com	$2a$10$ANxfeg7Eogx6xFIuV3aL7.e9Xr.qXJt7Tw7V4oVz03J.l8JJk8AJi	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1764704492259	\N	\N	\N	\N	\N
be96d6a1-33e2-4f9b-89c0-e3cf57bf56d6	2025-12-02 20:41:32.436119	2025-12-02 20:41:32.44504	INACTIVE	deleteuser1764704492355@example.com	$2a$10$2JpFWIRUmpopbXhJKOOq8uQtRbne7fOsy6MOWr5FRSjPxYOdrPdFO	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	deleteuser1764704492355	\N	\N	\N	\N	\N
34d227e3-c5bd-4223-bbbd-87222b486cf0	2025-12-02 21:11:54.499234	2025-12-02 21:11:54.532503	ACTIVE	updateuser1764706314338@example.com	$2a$10$6f.N9jIyN.V7XTNIW4xAEOYxj8j7LaDKCCd9WSmYaEwXHdDGq18sG	USER	\N	\N	Redmond	USA	Sarah	Williams	+1-222-333-4444	\N	test_profile_picture	updateuser1764706314338	\N	\N	\N	\N	Washington
eb51027e-8566-479c-be85-db121871657e	2025-12-02 21:11:54.637126	2025-12-02 21:11:54.637146	ACTIVE	newuser1764706314555@example.com	$2a$10$SoiLlKzz4a/N8AMuxnoAUO9WmePjUfzbFgTPUIUJ/FYupQCAYYE1W	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1764706314555	\N	\N	\N	\N	\N
0012cc59-1db2-4f64-b7ce-61f1815a5ceb	2025-12-02 21:11:54.723321	2025-12-02 21:11:54.735684	INACTIVE	deleteuser1764706314646@example.com	$2a$10$6YipyezzQ9Kn5JBqHyyqAOxJHnIpkOLBfeCVeGMW8rcqEBceofbuy	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	deleteuser1764706314646	\N	\N	\N	\N	\N
bfb4e063-5c47-46cc-b992-0198c34c80f7	2025-12-02 21:12:40.258314	2025-12-02 21:12:40.258356	ACTIVE	newuser1764706360019@example.com	$2a$10$2ZWqUv6avJlAxzW7G7aD/./xJ5dCl3VB3Ji5QrOba6Lg4sdlN3Vx6	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1764706360019	\N	\N	\N	\N	\N
aef3a5ac-4aa1-4ea8-aa1a-8876809abd70	2025-12-02 21:15:07.619946	2025-12-02 21:15:07.649865	ACTIVE	updateuser1764706507472@example.com	$2a$10$LhIxyq21JK2f/AwETS/Ck.z4NsFnLV29cFIad5lT6.LoEOyYjrc2O	USER	\N	\N	Redmond	USA	Sarah	Williams	+1-222-333-4444	\N	test_profile_picture	updateuser1764706507472	\N	\N	\N	\N	Washington
62b96b32-86f8-479f-b30f-68e299bb687f	2025-12-02 21:15:07.747002	2025-12-02 21:15:07.747022	ACTIVE	newuser1764706507667@example.com	$2a$10$bmKc8TzXsrzUwro07XIDCeBzK4AXieCEKQ4cp6eWXs8gtWuISTO.e	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1764706507667	\N	\N	\N	\N	\N
c0ef46f3-6c1a-4e3f-8d82-17a80aabff7f	2025-12-02 21:15:07.838404	2025-12-02 21:15:07.856663	INACTIVE	deleteuser1764706507762@example.com	$2a$10$G/msJ4kofmmc34g1d/.tW.95tF1mHAeXwmY4XK753FI1i/ZNK2Eke	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	deleteuser1764706507762	\N	\N	\N	\N	\N
856ee2ae-a777-471c-ab79-de3c20cbe9f2	2025-12-02 21:18:51.622567	2025-12-02 21:18:51.66294	ACTIVE	updateuser1764706731471@example.com	$2a$10$7NqkJNcf7lzI2Sed3Ofzn.fiSDJghAQ7UaOJB9GvF6L/G2a1U5ny6	USER	\N	\N	Redmond	USA	Sarah	Williams	+1-222-333-4444	\N	test_profile_picture	updateuser1764706731471	\N	\N	\N	\N	Washington
f16d6945-3eac-49b5-9487-2db3f6f4df86	2025-12-02 21:18:51.769065	2025-12-02 21:18:51.769084	ACTIVE	newuser1764706731675@example.com	$2a$10$LWCC5TbZrWH9kZNBKtCs9.0l2Ew1jaGxtatwIHwzo1fzcuZQRnoR.	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	newuser1764706731675	\N	\N	\N	\N	\N
62893447-e935-4c10-b595-1081a07b0fcb	2025-12-02 21:18:51.870162	2025-12-02 21:18:51.880617	INACTIVE	deleteuser1764706731775@example.com	$2a$10$L6ucZNQ0OkJiAMNZ1ozJwO3gzHkwUTPViO.UuDpR2/X2X5tG1tRJi	USER	\N	\N	\N	\N	\N	\N	\N	\N	\N	deleteuser1764706731775	\N	\N	\N	\N	\N
\.


--
-- Data for Name: users_benefits; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users_benefits (users_id, benefits) FROM stdin;
806370b0-82ee-4d7c-80be-139546905c68	Ubezpieczenie zdrowotne
806370b0-82ee-4d7c-80be-139546905c68	Elastyczne godziny pracy
806370b0-82ee-4d7c-80be-139546905c68	Praca zdalna
806370b0-82ee-4d7c-80be-139546905c68	Karnet na siłownię
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Ubezpieczenie zdrowotne
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Elastyczne godziny pracy
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Praca zdalna
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Karnet na siłownię
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Ubezpieczenie zdrowotne
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Elastyczne godziny pracy
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Praca zdalna
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Karnet na siłownię
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Ubezpieczenie zdrowotne
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Elastyczne godziny pracy
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Praca zdalna
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Karnet na siłownię
434e4de6-2422-476d-861c-4c7a37fa8f51	Ubezpieczenie zdrowotne
434e4de6-2422-476d-861c-4c7a37fa8f51	Elastyczne godziny pracy
434e4de6-2422-476d-861c-4c7a37fa8f51	Praca zdalna
434e4de6-2422-476d-861c-4c7a37fa8f51	Karnet na siłownię
\.


--
-- Data for Name: users_hardware; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users_hardware (users_id, hardware) FROM stdin;
806370b0-82ee-4d7c-80be-139546905c68	Laptop
806370b0-82ee-4d7c-80be-139546905c68	Monitor
806370b0-82ee-4d7c-80be-139546905c68	Klawiatura
806370b0-82ee-4d7c-80be-139546905c68	Mysz
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Laptop
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Monitor
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Klawiatura
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Mysz
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Laptop
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Monitor
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Klawiatura
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Mysz
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Laptop
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Monitor
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Klawiatura
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Mysz
434e4de6-2422-476d-861c-4c7a37fa8f51	Laptop
434e4de6-2422-476d-861c-4c7a37fa8f51	Monitor
434e4de6-2422-476d-861c-4c7a37fa8f51	Klawiatura
434e4de6-2422-476d-861c-4c7a37fa8f51	Mysz
\.


--
-- Data for Name: users_photos; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users_photos (users_id, photos) FROM stdin;
806370b0-82ee-4d7c-80be-139546905c68	https://officesnapshots.com/wp-content/uploads/2016/01/microsoft-san-francisco-office-design-5-1200x800.jpg
806370b0-82ee-4d7c-80be-139546905c68	https://rest.techbehemoths.com/storage/uploads/files/blog/microsoft-office-design-panama-6-1200x800.jpg
806370b0-82ee-4d7c-80be-139546905c68	https://news.microsoft.com/source/asia/wp-content/uploads/2021/01/noida-campus-workspace-gallery-1.jpg
806370b0-82ee-4d7c-80be-139546905c68	https://www.microsoft.com/en-us/security/blog/wp-content/uploads/2020/05/Lessons-learned-from-the-Microsoft-SOC.png
806370b0-82ee-4d7c-80be-139546905c68	https://news.microsoft.com/wp-content/uploads/prod/sites/45/2021/01/Picture4.jpg
806370b0-82ee-4d7c-80be-139546905c68	https://static01.nyt.com/images/2021/03/23/business/22microsoft-print/22economy-briefing-microsoftsurvey-videoSixteenByNineJumbo1600.jpg
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	https://www.chicagotribune.com/wp-content/uploads/migration/2022/06/14/KA3SJT4IFFBZPB7N55VKGSUMBE.jpg
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	https://static.dezeen.com/uploads/2022/03/meta-office-kings-cross-by-bennetts-associates_dezeen_2364_col_2-scaled.jpg
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	https://www.commercialdesignindia.com/cloud/2021/12/09/3Meta-Office-Gurgaon-Rohini-Devasher-scaled.jpg
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	https://assets-global.website-files.com/5f4a004f01308268d80d6e85/650b1c271c8c02a3b7c55ecc_meta-in-office-experiences.png
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	https://www.architecturalrecord.com/ext/resources/Issues/2023/08-August/Meta-Manhattan-Headquarters-01.jpg?1691864745
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	https://about.fb.com/wp-content/uploads/2022/03/241676389_1047609042642393_1940637480308294029_n.jpeg
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	https://officesnapshots.com/wp-content/uploads/2022/10/amazon-offices-singapore.jpg
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	https://static.tildacdn.com/tild3366-3464-4361-b131-356531666163/image.png
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	https://static01.nyt.com/images/2020/08/25/business/25Amazon-India-01/merlin_175989213_eb0e728c-de14-4adf-8c0a-60c461c08a1f-superJumbo.jpg
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	https://seosandwitch.com/wp-content/uploads/2020/08/amazon-india-office.jpg
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	https://www.commercialdesignindia.com/cloud/2023/03/13/IAqjN0LJ-image-1-1200x675.png
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	https://assets.bwbx.io/images/users/iqjWHBFdfxIU/ijhbtDGurIpg/v1/-1x-1.jpg
50412dfb-1940-4ccc-b39a-2cf6c85c8973	https://i.ytimg.com/vi/7Zk0njrazNs/maxresdefault.jpg
50412dfb-1940-4ccc-b39a-2cf6c85c8973	https://convene.com/wp-content/uploads/2019/05/Netflix-California-Office-e1558718534549.jpg
50412dfb-1940-4ccc-b39a-2cf6c85c8973	https://www.officeinspiration.com/wp-content/uploads/NETFLIX_Kalifornien10.jpg
50412dfb-1940-4ccc-b39a-2cf6c85c8973	https://images.ctfassets.net/pp2umg6suthk/1TVo7hhrbgomV1VTNnj3mS/7007ff8cb69e19e72f07a76826ebb039/201911_TOKYO_SELECTS_DSC08749.jpg
50412dfb-1940-4ccc-b39a-2cf6c85c8973	https://static01.nyt.com/images/2019/07/08/business/08NETFLIXLOBBY-01/merlin_157102920_bbcc45cc-672d-4600-92be-f7a3b64d4f21-superJumbo.jpg
50412dfb-1940-4ccc-b39a-2cf6c85c8973	https://www.officelovin.com/wp-content/uploads/2018/08/netflix.jpg
434e4de6-2422-476d-861c-4c7a37fa8f51	https://media.architecturaldigest.com/photos/63864739de5582d44f482a8f/16:9/w_2560%2Cc_limit/221012_Google_AD_MTV_MariposaCourtyard_0578.jpg
434e4de6-2422-476d-861c-4c7a37fa8f51	https://static.dezeen.com/uploads/2016/03/google-tel-aviv-office-interior-_dezeen_ban.jpg
434e4de6-2422-476d-861c-4c7a37fa8f51	https://www.shoparc.com/wp-content/uploads/2018/12/091129_google_1002_N2.jpg
434e4de6-2422-476d-861c-4c7a37fa8f51	https://static01.nyt.com/images/2021/05/02/business/00google-office1/00google-office1-videoSixteenByNineJumbo1600.jpg
434e4de6-2422-476d-861c-4c7a37fa8f51	https://media.architecturaldigest.com/photos/638648a6e1b76bb1a44c56b5/master/w_1600%2Cc_limit/2022_10_11_Google_AD_ATL_Lobby_00051.jpg
434e4de6-2422-476d-861c-4c7a37fa8f51	https://www.officelovin.com/wp-content/uploads/2015/02/google-budapest-office-2.jpg
\.


--
-- Data for Name: users_projects; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users_projects (users_id, projects) FROM stdin;
806370b0-82ee-4d7c-80be-139546905c68	Projekt A - Rozwój aplikacji internetowej dla e-commerce.
806370b0-82ee-4d7c-80be-139546905c68	Projekt B - Wdrożenie infrastruktury chmurowej.
806370b0-82ee-4d7c-80be-139546905c68	Projekt C - Tworzenie aplikacji mobilnej dla bankowości.
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Projekt A - Rozwój aplikacji internetowej dla e-commerce.
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Projekt B - Wdrożenie infrastruktury chmurowej.
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Projekt C - Tworzenie aplikacji mobilnej dla bankowości.
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Projekt A - Rozwój aplikacji internetowej dla e-commerce.
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Projekt B - Wdrożenie infrastruktury chmurowej.
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Projekt C - Tworzenie aplikacji mobilnej dla bankowości.
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Projekt A - Rozwój aplikacji internetowej dla e-commerce.
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Projekt B - Wdrożenie infrastruktury chmurowej.
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Projekt C - Tworzenie aplikacji mobilnej dla bankowości.
434e4de6-2422-476d-861c-4c7a37fa8f51	Projekt A - Rozwój aplikacji internetowej dla e-commerce.
434e4de6-2422-476d-861c-4c7a37fa8f51	Projekt B - Wdrożenie infrastruktury chmurowej.
434e4de6-2422-476d-861c-4c7a37fa8f51	Projekt C - Tworzenie aplikacji mobilnej dla bankowości.
\.


--
-- Data for Name: users_technologies; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.users_technologies (users_id, technologies) FROM stdin;
806370b0-82ee-4d7c-80be-139546905c68	Java
806370b0-82ee-4d7c-80be-139546905c68	Spring Boot
806370b0-82ee-4d7c-80be-139546905c68	AWS
806370b0-82ee-4d7c-80be-139546905c68	React
806370b0-82ee-4d7c-80be-139546905c68	Node.js
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Java
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Spring Boot
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	AWS
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	React
cf8901ec-dbcb-4dfc-b40f-1c0d4b2dc13a	Node.js
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Java
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Spring Boot
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	AWS
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	React
71dc7c5f-1c73-4b1d-9b37-0e9078f2fd0a	Node.js
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Java
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Spring Boot
50412dfb-1940-4ccc-b39a-2cf6c85c8973	AWS
50412dfb-1940-4ccc-b39a-2cf6c85c8973	React
50412dfb-1940-4ccc-b39a-2cf6c85c8973	Node.js
434e4de6-2422-476d-861c-4c7a37fa8f51	Java
434e4de6-2422-476d-861c-4c7a37fa8f51	Spring Boot
434e4de6-2422-476d-861c-4c7a37fa8f51	AWS
434e4de6-2422-476d-861c-4c7a37fa8f51	React
434e4de6-2422-476d-861c-4c7a37fa8f51	Node.js
\.


--
-- Name: adverts adverts_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.adverts
    ADD CONSTRAINT adverts_pkey PRIMARY KEY (id);


--
-- Name: categories categories_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_pkey PRIMARY KEY (id);


--
-- Name: files files_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.files
    ADD CONSTRAINT files_pkey PRIMARY KEY (id);


--
-- Name: jobs jobs_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.jobs
    ADD CONSTRAINT jobs_pkey PRIMARY KEY (id);


--
-- Name: notifications notifications_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_pkey PRIMARY KEY (id);


--
-- Name: offers offers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.offers
    ADD CONSTRAINT offers_pkey PRIMARY KEY (id);


--
-- Name: submission_notifications submission_notifications_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.submission_notifications
    ADD CONSTRAINT submission_notifications_pkey PRIMARY KEY (id);


--
-- Name: submissions submissions_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.submissions
    ADD CONSTRAINT submissions_pkey PRIMARY KEY (id);


--
-- Name: tasks tasks_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tasks
    ADD CONSTRAINT tasks_pkey PRIMARY KEY (id);


--
-- Name: timers timers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.timers
    ADD CONSTRAINT timers_pkey PRIMARY KEY (submission_id);


--
-- Name: users uk_6dotkott2kjsp8vw4d0m25fb7; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT uk_6dotkott2kjsp8vw4d0m25fb7 UNIQUE (email);


--
-- Name: users uk_r43af9ap4edm43mmtq01oddj6; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT uk_r43af9ap4edm43mmtq01oddj6 UNIQUE (username);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: users_photos fk1budlk23o8317c9xar4pcrfpy; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users_photos
    ADD CONSTRAINT fk1budlk23o8317c9xar4pcrfpy FOREIGN KEY (users_id) REFERENCES public.users(id);


--
-- Name: submission_task fk38b48ufh9fsa3hw03upprfjjl; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.submission_task
    ADD CONSTRAINT fk38b48ufh9fsa3hw03upprfjjl FOREIGN KEY (task_id) REFERENCES public.tasks(id);


--
-- Name: jobs_keys fk4beq1it3vpdd79xtea950swd2; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.jobs_keys
    ADD CONSTRAINT fk4beq1it3vpdd79xtea950swd2 FOREIGN KEY (jobs_id) REFERENCES public.jobs(id);


--
-- Name: user_favorites fk4sv7b9w9adr0fjnc4u10exlwm; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.user_favorites
    ADD CONSTRAINT fk4sv7b9w9adr0fjnc4u10exlwm FOREIGN KEY (user_id) REFERENCES public.users(id);


--
-- Name: offers fk56anp01wa3j1bhgnq2yduv1q9; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.offers
    ADD CONSTRAINT fk56anp01wa3j1bhgnq2yduv1q9 FOREIGN KEY (submission_id) REFERENCES public.submissions(id);


--
-- Name: adverts fk73jqs2ergjv30ctmm3n5gj3lv; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.adverts
    ADD CONSTRAINT fk73jqs2ergjv30ctmm3n5gj3lv FOREIGN KEY (job_id) REFERENCES public.jobs(id);


--
-- Name: submission_task fkb0wnmjiph2g3ita5gvvq2qre7; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.submission_task
    ADD CONSTRAINT fkb0wnmjiph2g3ita5gvvq2qre7 FOREIGN KEY (submission_id) REFERENCES public.submissions(id);


--
-- Name: jobs_specializations fkbk5uq1nl1jwoowdya9tc7kh7v; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.jobs_specializations
    ADD CONSTRAINT fkbk5uq1nl1jwoowdya9tc7kh7v FOREIGN KEY (jobs_id) REFERENCES public.jobs(id);


--
-- Name: users_technologies fkd7og8lutkuojkytuvooflmyo8; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users_technologies
    ADD CONSTRAINT fkd7og8lutkuojkytuvooflmyo8 FOREIGN KEY (users_id) REFERENCES public.users(id);


--
-- Name: tasks fke7ftwjhc96xx5ui2e1cbib5k2; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tasks
    ADD CONSTRAINT fke7ftwjhc96xx5ui2e1cbib5k2 FOREIGN KEY (submission_id) REFERENCES public.submissions(id);


--
-- Name: user_submissions fkf55jk9yk4b2r4ultuvax1kvbe; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.user_submissions
    ADD CONSTRAINT fkf55jk9yk4b2r4ultuvax1kvbe FOREIGN KEY (user_id) REFERENCES public.users(id);


--
-- Name: users_projects fkhcr3t491sjt9yk1kmckf6vjo2; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users_projects
    ADD CONSTRAINT fkhcr3t491sjt9yk1kmckf6vjo2 FOREIGN KEY (users_id) REFERENCES public.users(id);


--
-- Name: task_test_cases fkhm4tv0mf2p1p13oclemrjwnv0; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.task_test_cases
    ADD CONSTRAINT fkhm4tv0mf2p1p13oclemrjwnv0 FOREIGN KEY (task_id) REFERENCES public.tasks(id);


--
-- Name: users_hardware fkjslxtmwexbu4q6lve0ad0f36y; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users_hardware
    ADD CONSTRAINT fkjslxtmwexbu4q6lve0ad0f36y FOREIGN KEY (users_id) REFERENCES public.users(id);


--
-- Name: users_benefits fkjswb5ken4fbp3xjuteo7yfoun; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users_benefits
    ADD CONSTRAINT fkjswb5ken4fbp3xjuteo7yfoun FOREIGN KEY (users_id) REFERENCES public.users(id);


--
-- Name: jobs fklunrv9ems34544ff26wyfa89v; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.jobs
    ADD CONSTRAINT fklunrv9ems34544ff26wyfa89v FOREIGN KEY (category_id) REFERENCES public.categories(id);


--
-- Name: jobs_technologies fkpo0j4bicuo95jf826844behpy; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.jobs_technologies
    ADD CONSTRAINT fkpo0j4bicuo95jf826844behpy FOREIGN KEY (jobs_id) REFERENCES public.jobs(id);


--
-- Name: submissions fkq1j6k19tbi2nl52emm7fc3p6i; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.submissions
    ADD CONSTRAINT fkq1j6k19tbi2nl52emm7fc3p6i FOREIGN KEY (job_id) REFERENCES public.jobs(id);


--
-- Name: jobs_benefits fkq4ejgv9uw5js659u2fvwnxhb1; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.jobs_benefits
    ADD CONSTRAINT fkq4ejgv9uw5js659u2fvwnxhb1 FOREIGN KEY (jobs_id) REFERENCES public.jobs(id);


--
-- Name: offers fkq9g39lyw80gjqrjbxkwnljilf; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.offers
    ADD CONSTRAINT fkq9g39lyw80gjqrjbxkwnljilf FOREIGN KEY (advert_id) REFERENCES public.adverts(id);


--
-- PostgreSQL database dump complete
--

