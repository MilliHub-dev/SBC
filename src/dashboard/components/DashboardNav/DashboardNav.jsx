import {
	Box,
	Button,
	Container,
	Icon,
	Image,
	Link,
	Text,
	Flex,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { FaWallet, FaUser, FaRightFromBracket, FaCoins } from "react-icons/fa6";
import { IoMenuSharp } from "react-icons/io5";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { useWeb3 } from "../../../hooks/useWeb3";
import LoginModal from "../../../components/Login/LoginModal";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { walletButtonStyle } from "../../../components/Navbar/Navbar";

const BalanceCard = ({ label, value, color = "cyan" }) => (
	<Box
		className="glass"
		px={4}
		py={2}
		borderRadius="xl"
		textAlign="center"
		minW="80px"
	>
		<Text fontSize="xs" color="whiteAlpha.600" textTransform="uppercase" letterSpacing="wide">
			{label}
		</Text>
		<Text
			fontSize="sm"
			fontWeight="bold"
			color={`${color}.400`}
			fontFamily="heading"
		>
			{value}
		</Text>
	</Box>
);

const DashboardNav = ({ onToggleSidebar }) => {
	const navigate = useNavigate();

	const {
		isConnected,
		isLoggedIn,
		userPoints,
		sabiBalance,
		solBalance,
		logout,
	} = useWeb3();
	const [openLoginModal, setOpenLoginModal] = useState(false);

	const handleLogout = async () => {
		await logout();
		navigate('/');
	};

	return (
		<>
			<LoginModal
				openLoginModal={openLoginModal}
				setOpenLoginModal={setOpenLoginModal}
			/>
			<Box
				position="fixed"
				top={0}
				left={0}
				right={0}
				h="70px"
				bg="rgba(3, 60, 89, 0.96)"
				backdropFilter="saturate(1.4) blur(18px)"
				borderBottom="1px solid rgba(255, 255, 255, 0.08)"
				pl={{ base: 0, md: "80px" }}
				zIndex={997}
			>
				<Flex
					h="full"
					justify="space-between"
					align="center"
					px={{ base: 4, md: 6 }}
				>
					{/* Logo */}
					<RouterLink to="/">
						<Image src="/sabi-cash-wordmark.png" alt="Sabi Cash home" h={{ base: "22px", md: "26px" }} w="auto" objectFit="contain" />
					</RouterLink>

					{/* Right side */}
					<Flex gap={3} align="center">
						{/* Balance displays */}
						{isConnected && (
							<Flex
								display={{ base: "none", lg: "flex" }}
								align="center"
								gap={3}
							>
								<BalanceCard label="SOL" value={solBalance} color="purple" />
								<BalanceCard label="SBC" value={sabiBalance} color="cyan" />
								{isLoggedIn && (
									<BalanceCard label="Points" value={userPoints} color="green" />
								)}
							</Flex>
						)}

						{/* Logout button */}
						{isLoggedIn && (
							<Button
								onClick={handleLogout}
								size="sm"
								bg="transparent"
								color="white"
								border="1.5px solid rgba(255, 255, 255, 0.4)"
								borderRadius="full"
								h="40px"
								px={5}
								fontWeight="900"
								leftIcon={<FaRightFromBracket />}
								_hover={{ bg: "rgba(255, 255, 255, 0.08)", borderColor: "white" }}
								transition="all 0.3s ease"
								display={{ base: "none", md: "flex" }}
							>
								Logout
							</Button>
						)}

						{/* Login button */}
						{!isLoggedIn && (
							<Button
								onClick={() => setOpenLoginModal(true)}
								size="sm"
								bg="white"
								color="navy"
								borderRadius="full"
								h="40px"
								px={5}
								fontWeight="900"
								leftIcon={<FaUser />}
								_hover={{ opacity: 0.9 }}
								transition="all 0.3s ease"
							>
								<Text display={{ base: "none", md: "block" }}>Login</Text>
							</Button>
						)}

						{/* Wallet button */}
						<WalletMultiButton style={walletButtonStyle} />

						{/* Mobile menu button */}
						<Button
							onClick={onToggleSidebar}
							display={{ base: "flex", md: "none" }}
							className="glass"
							color="white"
							borderRadius="xl"
							p={2}
							minW="auto"
							_hover={{
								bg: "rgba(103, 232, 249, 0.1)",
							}}
						>
							<Icon as={IoMenuSharp} boxSize={6} />
						</Button>
					</Flex>
				</Flex>
			</Box>
		</>
	);
};

export default DashboardNav;
