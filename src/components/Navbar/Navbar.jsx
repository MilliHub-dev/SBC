import React, { useState, useEffect } from "react";
import { Box, Button, Icon, Image, Link as ChakraLink, Flex, Container } from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import { HiMenuAlt3 } from "react-icons/hi";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import LoginModal from "../Login/LoginModal";
import { useWeb3 } from "../../hooks/useWeb3";

/* Section links on the home page; "/#id" so they also work from other pages. */
export const NAV_LINKS = [
	{ label: "Ride-to-earn", href: "/#earn" },
	{ label: "Staking", href: "/#staking" },
	{ label: "Tokenomics", href: "/#tokenomics" },
	{ label: "FAQ", href: "/#faq" },
	{ label: "Resources", href: "/resources" },
];

/* Sabi Ride wallet button: solid brand blue pill. */
export const walletButtonStyle = {
	background: "#0088CD",
	borderRadius: "9999px",
	padding: "0 18px",
	height: "40px",
	fontFamily: "Lato, system-ui, sans-serif",
	fontWeight: 900,
	fontSize: "14px",
	lineHeight: "40px",
	border: "none",
};

/**
 * Top menu in the Sabi Ride style (see sabiride/src/components/Nav.jsx):
 * transparent over the navy hero, solid navy once scrolled.
 */
const Navbar = ({ setIsOpenNavbar }) => {
	const [openLoginModal, setOpenLoginModal] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const { isLoggedIn } = useWeb3();
	const navigate = useNavigate();

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 30);
		handleScroll();
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const handleDashboardClick = () => {
		if (isLoggedIn) navigate("/dashboard");
		else setOpenLoginModal(true);
	};

	return (
		<>
			<LoginModal openLoginModal={openLoginModal} setOpenLoginModal={setOpenLoginModal} />
			<Box
				as="nav"
				position="fixed"
				top={0}
				left={0}
				right={0}
				zIndex={1000}
				transition="background 0.4s, backdrop-filter 0.4s, box-shadow 0.4s"
				bg={scrolled ? "rgba(3, 60, 89, 0.94)" : "transparent"}
				backdropFilter={scrolled ? "saturate(1.4) blur(18px)" : "none"}
				boxShadow={scrolled ? "0 1px 0 rgba(255,255,255,.06)" : "none"}
			>
				<Container maxW="1288px" px={6}>
					<Flex align="center" justify="space-between" h="76px" gap={6}>
						<Link to="/" aria-label="Sabi Cash home">
							<Image src="/sabi-cash-wordmark.png" alt="Sabi Cash" h={{ base: "26px", md: "30px" }} w="auto" objectFit="contain" />
						</Link>

						<Flex as="ul" display={{ base: "none", lg: "flex" }} gap={8} listStyleType="none" m={0} p={0}>
							{NAV_LINKS.map((link) => (
								<li key={link.href}>
									<ChakraLink
										href={link.href}
										color="rgba(255,255,255,.72)"
										fontWeight="700"
										fontSize="15px"
										transition="color .2s"
										_hover={{ color: "white", textDecoration: "none" }}
									>
										{link.label}
									</ChakraLink>
								</li>
							))}
						</Flex>

						<Flex align="center" gap={3}>
							<Button
								onClick={handleDashboardClick}
								display={{ base: "none", md: "inline-flex" }}
								variant="plain"
								color="rgba(255,255,255,.72)"
								fontWeight="700"
								fontSize="15px"
								px={2}
								_hover={{ color: "white" }}
							>
								Dashboard
							</Button>
							{!isLoggedIn && (
								<Button
									onClick={() => setOpenLoginModal(true)}
									display={{ base: "none", md: "inline-flex" }}
									bg="white"
									color="navy"
									borderRadius="full"
									h="40px"
									px={5}
									fontWeight="900"
									fontSize="14.5px"
									_hover={{ opacity: 0.9 }}
								>
									Log in
								</Button>
							)}
							<Box display={{ base: "none", md: "block" }}>
								<WalletMultiButton style={walletButtonStyle} />
							</Box>
							<Button
								onClick={() => setIsOpenNavbar(true)}
								display={{ base: "flex", lg: "none" }}
								variant="plain"
								color="white"
								w="44px"
								h="44px"
								minW="44px"
								borderRadius="12px"
								aria-label="Open menu"
							>
								<Icon as={HiMenuAlt3} boxSize={6} />
							</Button>
						</Flex>
					</Flex>
				</Container>
			</Box>
		</>
	);
};

export default Navbar;
