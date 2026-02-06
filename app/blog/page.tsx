"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";


const blogs = [
    {
        slug: "blog-post-one",
        title: "Blog Post One",
        date: "3/11/19",
        image: "/section.webp",
    },
    {
        slug: "blog-post-two",
        title: "Blog Post Two",
        date: "3/11/19",
        image: "/support.webp",
    },
    {
        slug: "blog-post-three",
        title: "Blog Post Three",
        date: "3/11/19",
        image: "/hero-main.webp",
    },
    {
        slug: "blog-post-four",
        title: "Blog Post Four",
        date: "3/11/19",
        image: "/hero-small.webp",
    },
];

export default function Blogpage() {

    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;
        setSubmitted(true);
    };

    return (
        <>
            {/* ================= HERO SECTION ================= */}

            <section className="max-w-[1200px] mx-auto grid grid-cols-2 items-center px-16 gap-24 pb-28">
                {/* LEFT IMAGE – BIG ARCH */}
                <div className="relative h-[720px] overflow-hidden pb-28 rounded-t-[360px]">
                    <Image src="/blog-1.webp" alt="Lilac flowers" fill className="object-cover" priority />
                </div>
                {/* RIGHT CONTENT */}
                <div className="max-w-xl">
                    <h2 className="text-[64px] leading-[1.1] font-medium mb-8 "> Thoughts on Therapy & Mental Health </h2>
                    <p className="text-[28px] mb-12 ">Anxiety & overthinking

                        Burnout

                        Emotional regulation

                        High achievers & stress</p>
                </div>
            </section>
            {/* ================= BLOG LIST ================= */}
            <section className="bg-[#ebe6de] pt-40 pb-48">
                <div className="max-w-[1600px] mx-auto px-16 grid grid-cols-2 gap-x-32 gap-y-48">
                    {blogs.map((blog) => (
                        <motion.div
                            key={blog.slug}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="w-full"
                        >
                            {/* IMAGE */}
                            <div className="relative w-full h-[520px] overflow-hidden mb-10">
                                <Image
                                    src={blog.image}
                                    alt={blog.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* CONTENT */}
                            <div className="mt-6">
                                <p className="text-sm mb-4">{blog.date}</p>

                                <h2 className="text-[48px] font-medium text-[#1f3d1b] mb-6">
                                    {blog.title}
                                </h2>

                                <Link
                                    href={`/blog/${blog.slug}`}
                                    className="underline text-base"
                                >
                                    Read More
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>


            {/* ================= SUBSCRIBE SECTION ================= */}
            <section className="bg-[#8a8751] py-32">
                <div className="max-w-[1200px] mx-auto border border-[#d8d6c2] px-6 py-24 text-center text-[#f5f4ea]">

                    {!submitted ? (
                        <>
                            <h2 className="text-[48px] font-medium mb-6">
                                Subscribe
                            </h2>

                            <p className="text-lg mb-14">
                                Sign up with your email address to receive news and updates.
                            </p>

                            <form
                                onSubmit={handleSubmit}
                                className="flex flex-col md:flex-row justify-center gap-4 max-w-xl mx-auto"
                            >
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-6 py-4 text-black outline-none"
                                />

                                <button
                                    type="submit"
                                    className="border border-[#f5f4ea] px-8 py-4 uppercase tracking-widest text-sm hover:bg-[#f5f4ea] hover:text-[#8a8751] transition"
                                >
                                    Send Message
                                </button>
                            </form>

                            <p className="text-sm mt-10 opacity-90">
                                We respect your privacy.
                            </p>
                        </>
                    ) : (
                        <>
                            <h2 className="text-[48px] font-medium mb-6">
                                Thank you ✨
                            </h2>

                            <p className="text-lg">
                                You’ve been successfully subscribed.
                            </p>
                        </>
                    )}

                </div>
            </section>


        </>
    );
}
