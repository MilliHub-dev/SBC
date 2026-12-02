import Navbar from "../components/Navbar/Navbar";
import MobileNav from "../components/MobileNav/MobileNav";
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Container } from "@chakra-ui/react";

const RootLayout = () => {
	const [openNavbar, setIsOpenNavbar] = useState(false);
	return (
		<Container
			bg="deep"
			fluid
			p={0}
			h={"100%"}
			display={"flex"}
			flexDirection={"column"}
			overflowX={"hidden"}
		>
			<MobileNav openNavbar={openNavbar} setIsOpenNavbar={setIsOpenNavbar} />
			<Navbar setIsOpenNavbar={setIsOpenNavbar} />

			<Outlet />
		</Container>
	);
};

export default RootLayout;
