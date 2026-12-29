import React from 'react';
import Logo  from '../components/Logo.js';
import Image from '../components/Image.js';

export default () => {
    const route = { title: 'Privacy & Cookie Policy' };
    document.title = `${route.title} | ${goesmad.meta.title}`;

    const slug = route.title.toLowerCase().replace(/[^a-z0-9]/g, '');

    return (
        <div className="route" data-slug={slug}>

            <section className="hero">
                <div className="container">
                    <div className="row row--content">
                        <div className="col">
                            <Logo classes="margin--center" />
                        </div>
                    </div>
                </div>
                <div className="bg">
                    <Image src="../../public/media/hero.jpg" alt="" />
                </div>
            </section>

            <section className="about">
                <div className="container narrow">
                    <div className="row row--heading">
                        <div className="col">
                            <p className="fs1-5">{route.title}</p>

                            <p className="fs1 margin-top-3">Privacy Overview:</p>
                            <p className="gray margin-top-0-5">At GoesMad.cc, we are committed to protecting your privacy. This Privacy and Cookies Policy explains how we collect, use, and safeguard your information when you visit our website.</p>

                            <p className="fs1 margin-top-1-5">Information Collection:</p>
                            <p className="gray margin-top-0-5">We collect information that you provide directly to us, such as when you register, fill out a form, or communicate with us. This may include your name, email address, and other contact details. Additionally, we automatically collect certain information when you visit our website, such as your IP address and browsing behavior.</p>

                            <p className="fs1 margin-top-1-5">Use of Information:</p>
                            <p className="gray margin-top-0-5">The information we collect is used to enhance your experience on our website, provide customer service, process transactions, and send periodic emails regarding your order or other products and services.</p>

                            <p className="fs1 margin-top-1-5">Cookies:</p>
                            <p className="gray margin-top-0-5">We use cookies to improve the functionality of our website and your experience. Cookies are small files that a site or its service provider transfers to your computer's hard drive through your Web browser (if you allow) that enables the site's or service provider's systems to recognize your browser and capture and remember certain information.</p>

                            <p className="fs1 margin-top-1-5">Data Protection:</p>
                            <p className="gray margin-top-0-5">We implement a variety of security measures to maintain the safety of your personal information. We use encryption technology and secure servers to protect your data.</p>

                            <p className="fs1 margin-top-1-5">Your Rights:</p>
                            <p className="gray margin-top-0-5">Under GDPR, you have the right to access, rectify, delete, or restrict the processing of your personal data. If you wish to exercise any of these rights, please email us at gamesgoesmad@gmail.com</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}