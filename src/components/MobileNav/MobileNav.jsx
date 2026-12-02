import { Box, Button, Icon, Image, Link, Text, Flex, VStack } from "@chakra-ui/react";
import React, { useState } from "react";
import { CgClose } from "react-icons/cg";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { FaTwitter, FaDiscord, FaTelegram } from "react-icons/fa";
import { Link as RouterLink } from "react-router-dom";
import LoginModal from "../Login/LoginModal";
import { useWeb3 } from "../../hooks/useWeb3";
import { NAV_LINKS, walletButtonStyle } from "../Navbar/Navbar";

const socialLinks = [
	{ icon: FaTwitter, href: "https://x.com/SabiRide", label: "Sabi Ride on X" },
	{ icon: FaDiscord, href: "https://discord.gg/ZvpTZXBC", label: "Sabi Cash on Discord" },
	{ icon: FaTelegram, href: "#", label: "Sabi Cash on Telegram" },
];

const rowStyle = {
	display: "block",
	color: "white",
	fontWeight: "700",
	fontSize: "18px",
	py: "14px",
	px: "16px",
	borderRadius: "14px",
	_hover: { bg: "rgba(255,255,255,.06)", textDecoration: "none" },
};

/** Full-screen phone menu in the Sabi Ride style (navy panel, large links). */
const MobileNav = ({ openNavbar, setIsOpenNavbar }) => {
	const [openLoginModal, setOpenLoginModal] = useState(false);
	const { isLoggedIn } = useWeb3();
	const close = () => setIsOpenNavbar(false);

	return (
		<>
			<LoginModal openLoginModal={openLoginModal} setOpenLoginModal={setOpenLoginModal} />
			<Box
				position="fixed"
				inset={0}
				zIndex={9999}
				bg="deep"
				transform={`translateX(${openNavbar ? 0 : "100%"})`}
				transition="transform 0.3s cubic-bezier(.2,.8,.2,1)"
				display="flex"
				flexDirection="column"
				p={6}
				aria-hidden={!openNavbar}
			>
				<Flex justify="space-between" align="center" mb={6}>
					<Link as={RouterLink} to="/" onClick={close}>
						<Image src="/sabi-cash-wordmark.png" h="28px" alt="Sabi Cash" objectFit="contain" />
					</Link>
					<Button onClick={close} variant="plain" color="white" w="44px" h="44px" minW="44px" aria-label="Close menu">
						<Icon as={CgClose} boxSize={6} />
					</Button>
				</Flex>

				<VStack gap={1} align="stretch" flex={1}>
					{NAV_LINKS.map((link) => (
						<Link key={link.href} href={link.href} onClick={close} {...rowStyle}>
							{link.label}
						</Link>
					))}
					<Link as={RouterLink} to="/dashboard" onClick={close} {...rowStyle}>
						Dashboard
					</Link>
					{!isLoggedIn && (
						<Button
							onClick={() => {
								close();
								setOpenLoginModal(true);
							}}
							mt={4}
							bg="white"
							color="navy"
							borderRadius="full"
							h="52px"
							fontWeight="900"
							fontSize="16px"
						>
							Log in
						</Button>
					)}
				</VStack>

				<Box mt="auto" pt={6}>
					<Flex justify="center" mb={5}>
						<WalletMultiButton style={{ ...walletButtonStyle, height: "48px", lineHeight: "48px", minWidth: "200px", justifyContent: "center" }} />
					</Flex>
					<Flex justify="center" gap={3} mb={4}>
						{socialLinks.map((social) => (
							<Link
								key={social.label}
								href={social.href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={social.label}
								w="44px"
								h="44px"
								borderRadius="12px"
								border="1px solid rgba(255,255,255,.14)"
								display="flex"
								alignItems="center"
								justifyContent="center"
								_hover={{ bg: "blue.500", borderColor: "blue.500" }}
							>
								<Icon as={social.icon} color="white" boxSize={4} />
							</Link>
						))}
					</Flex>
					<Text textAlign="center" color="rgba(255,255,255,.6)" fontSize="13px">
						Live on Solana mainnet
					</Text>
				</Box>
			</Box>
		</>
	);
};

export default MobileNav;
