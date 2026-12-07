--
-- PostgreSQL database dump
--

\restrict jW8v9GZmEpa2d6zg45Jo6dAjbHVoIp8leB2VnBEkXST4nLBDIVe3e2paHbRG4X8

-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.6

-- Started on 2026-12-07 21:29:57

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 220 (class 1259 OID 16400)
-- Name: dictionary_entries; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.dictionary_entries (
    id bigint NOT NULL,
    user_id bigint NOT NULL,
    source_text text NOT NULL,
    translation text NOT NULL,
    source_language text NOT NULL,
    target_language text NOT NULL,
    note text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT entries_source_lang_not_empty CHECK ((btrim(source_language) <> ''::text)),
    CONSTRAINT entries_source_not_empty CHECK ((btrim(source_text) <> ''::text)),
    CONSTRAINT entries_target_lang_not_empty CHECK ((btrim(target_language) <> ''::text)),
    CONSTRAINT entries_translation_not_empty CHECK ((btrim(translation) <> ''::text))
);


--
-- TOC entry 219 (class 1259 OID 16399)
-- Name: dictionary_entries_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.dictionary_entries ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.dictionary_entries_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 217 (class 1259 OID 16389)
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    id bigint NOT NULL,
    email text NOT NULL,
    password_hash text NOT NULL,
    display_name text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT users_email_not_empty CHECK ((btrim(email) <> ''::text))
);


--
-- TOC entry 218 (class 1259 OID 16397)
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.users ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.users_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- TOC entry 4657 (class 2606 OID 16407)
-- Name: dictionary_entries dictionary_entries_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.dictionary_entries
    ADD CONSTRAINT dictionary_entries_pkey PRIMARY KEY (id);


--
-- TOC entry 4655 (class 2606 OID 16396)
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- TOC entry 4658 (class 1259 OID 16413)
-- Name: dictionary_entries_user_created_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX dictionary_entries_user_created_idx ON public.dictionary_entries USING btree (user_id, created_at DESC, id DESC) WITH (deduplicate_items='true');


--
-- TOC entry 4653 (class 1259 OID 16398)
-- Name: users_email_unique; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX users_email_unique ON public.users USING btree (lower(email)) WITH (deduplicate_items='true');


--
-- TOC entry 4659 (class 2606 OID 16408)
-- Name: dictionary_entries dictionary_entries_user_fk; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.dictionary_entries
    ADD CONSTRAINT dictionary_entries_user_fk FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE NOT VALID;


-- Completed on 2026-12-07 21:29:57

--
-- PostgreSQL database dump complete
--

\unrestrict jW8v9GZmEpa2d6zg45Jo6dAjbHVoIp8leB2VnBEkXST4nLBDIVe3e2paHbRG4X8

