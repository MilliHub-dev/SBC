import { Box, Container, Link, Text, Flex, Icon, Grid, Image } from "@chakra-ui/react";
import React from "react";
import { FaTwitter, FaDiscord, FaTelegram, FaGithub, FaMedium } from "react-icons/fa";
import { Link as RouterLink } from "react-router-dom";
import { SABI_CASH_CONTRACT_ADDRESS, SOLANA_EXPLORER_MINT_URL, SOLSCAN_MINT_URL } from "../../config/web3Config";

const socialLinks = [
	{ icon: FaTwitter, href: "https://x.com/SabiRide", label: "Twitter" },
	{ icon: FaDiscord, href: "https://discord.gg/ZvpTZXBC", label: "Discord" },
	{ icon: FaTelegram, href: "#", label: "Telegram" },
	{ icon: FaGithub, href: "#", label: "GitHub" },
	{ icon: FaMedium, href: "#", label: "Medium" },
];

const columns = [
	{
		title: "Dashboard",
		links: [
			{ label: "Dashboard", href: "/dashboard" },
			{ label: "Staking", href: "/dashboard/staking" },
			{ label: "Mining", href: "/dashboard/start-mining" },
			{ label: "Rewards", href: "/dashboard/rewards" },
		],
	},
	{
		title: "Resources",
		links: [
			{ label: "Documentation", href: "/resources#documentation" },
			{ label: "Whitepaper", href: "/resources#whitepaper" },
			{ label: "Tokenomics", href: "/resources#tokenomics" },
			{ label: "Roadmap", href: "/resources#roadmap" },
		],
	},
	{
		title: "Legal",
		links: [
			{ label: "Privacy Policy", href: "/legal#privacy" },
			{ label: "Terms of Service", href: "/legal#terms" },
			{ label: "Cookie Policy", href: "/legal#cookies" },
		],
	},
];

const linkStyle = {
	display: "block",
	color: "rgba(255,255,255,.6)",
	fontSize: "15px",
	mb: "10px",
	transition: "color .2s",
	_hover: { color: "white", textDecoration: "none" },
};

/** Footer in the Sabi Ride style (see sabiride/src/components/Footer.jsx). */
const Footer = () => {
	return (
		<Box as="footer" bg="deep" color="rgba(255,255,255,.6)" pt="70px" pb="34px">
			<Container maxW="1288px" px={6}>
				<Grid templateColumns={{ base: "1fr", sm: "1fr 1fr", lg: "1.5fr 1fr 1fr 1fr" }} gap="30px">
					<Box>
						<Image src="/sabi-cash-wordmark.png" alt="Sabi Cash" h="32px" w="auto" objectFit="contain" mb={5} />
						<Text fontSize="15px" lineHeight="1.7" maxW="320px" mb={5}>
							The future of mobility rewards. Earn $SBC tokens for every ride, stake for passive income, and be part
							of the decentralized transportation revolution.
						</Text>
						<Flex gap="10px">
							{socialLinks.map((social) => (
								<Link
									key={social.label}
									href={social.href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`Sabi Cash on ${social.label}`}
									w="40px"
									h="40px"
									borderRadius="12px"
									border="1px solid rgba(255,255,255,.14)"
									display="grid"
									placeItems="center"
									_hover={{ bg: "blue.500", borderColor: "blue.500" }}
								>
									<Icon as={social.icon} boxSize="18px" color="white" />
								</Link>
							))}
						</Flex>
					</Box>
					{columns.map((col) => (
						<Box key={col.title}>
							<Text color="white" fontSize="15px" fontWeight="900" mb={4}>
								{col.title}
							</Text>
							{col.links.map((l) => (
								<Link key={l.href} as={RouterLink} to={l.href} {...linkStyle}>
									{l.label}
								</Link>
							))}
						</Box>
					))}
				</Grid>

				<Box mt="40px" p="18px 20px" borderRadius="18px" border="1px solid rgba(255,255,255,.1)" bg="rgba(255,255,255,.04)">
					<Flex direction={{ base: "column", md: "row" }} gap={3} justify="space-between" align={{ md: "center" }}>
						<Box minW={0}>
							<Text fontSize="13px">Token address</Text>
							<Text color="white" fontWeight="700" fontSize="14px" fontFamily="mono" wordBreak="break-all">
								{SABI_CASH_CONTRACT_ADDRESS}
							</Text>
						</Box>
						<Flex gap={5} flexShrink={0}>
							<Link href={SOLANA_EXPLORER_MINT_URL} target="_blank" rel="noopener noreferrer" color="cyan.400" fontWeight="700" fontSize="14px">
								Solana Explorer
							</Link>
							<Link href={SOLSCAN_MINT_URL} target="_blank" rel="noopener noreferrer" color="cyan.400" fontWeight="700" fontSize="14px">
								Solscan
							</Link>
						</Flex>
					</Flex>
				</Box>

				<Flex
					borderTop="1px solid rgba(255,255,255,.1)"
					mt="40px"
					pt="24px"
					justify="space-between"
					wrap="wrap"
					gap={3}
					fontSize="14px"
				>
					<Text>© {new Date().getFullYear()} Sabi Cash, part of Sabi Ride. All rights reserved.</Text>
					<Text>Built on Solana</Text>
				</Flex>
			</Container>
		</Box>
	);
};

export default Footer;
