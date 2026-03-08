import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./Browsernav.css";
import Users, { UserDetails } from "./User";

function Home() {
	return (
		<>
			<h1>Welcome to Home Page</h1>
			<p>Shop as you like................</p>
		</>
	);
}

function About() {
	return (
		<>
			<h1>Welcome to About Page</h1>
			<p>We are leaders in industry</p>
		</>
	);
}

function Services() {
	return (
		<>
			<p>We are offering different services</p>
			<ul>
				<li>One day delivery</li>
				<li>Home Delivery</li>
				<li>On Call delivery</li>
			</ul>
		</>
	);
}

function Blog() {
	return (
		<>
			<section>
				<article>We got ISO:2001 certificate from the govt of india</article>
				<article>Our family is 1.5M</article>
			</section>
		</>
	);
}

function Contact() {
	return (
		<>
			<p>All rights reserved GUVI 2026</p>
		</>
	);
}

function NotFound() {
	return (
		<>
			<h1>Page you are searching is not present at the moment</h1>
		</>
	);
}

function Browsernav() {
	return (
		<Router>
			<nav className="navbar">
				<Link to="/">Home</Link> | <Link to="/about">About</Link> | <Link to="/services">Services</Link> | <Link to="/blog">Blog</Link> | <Link to="/contact">Contact</Link> | <Link to="/users">Users</Link>
			</nav>

			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
				<Route path="/services" element={<Services />} />
				<Route path="/blog" element={<Blog />} />
				<Route path="/contact" element={<Contact />} />
				<Route path="/users" element={<Users />} />
				<Route path="/users/:id" element={<UserDetails />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
		</Router>
	);
}

export default Browsernav;

