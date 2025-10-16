import React from 'react';
import './LearnSection.css';

interface LearnSectionProps {
  language: string;
  learnTopic: string | null;
  setLearnTopic: (topic: string | null) => void;
  onHomeSectionOpen: () => void;
}

const LearnSection: React.FC<LearnSectionProps> = ({
  language,
  learnTopic,
  setLearnTopic,
  onHomeSectionOpen,
}: LearnSectionProps) => {
  const translations = {
    fr: {
      topics: "Sujets",
      wallet: "Portefeuilles Crypto",
      tokens: "Tokens",
      nfts: "NFTs",
      tokenApprovals: "Token Approvals",
      howToRevoke: "Comment révoquer",
      permitSignatures: "Permit Signatures",
      backToScanner: "Retour au scanner",
      learningCenter: "Centre d'apprentissage",
      selectTopic: "Sélectionnez un sujet dans le menu pour en savoir plus sur la sécurité des crypto-monnaies et la gestion des autorisations.",
      
      // Wallet section
      walletTitle: "Qu'est-ce qu'un portefeuille crypto (wallet) ?",
      definitionTitle: "Définition et fonction",
      walletDefinition: "Un portefeuille crypto est un outil numérique qui vous permet de stocker, gérer et interagir avec vos crypto-monnaies sur une blockchain. Contrairement à un portefeuille physique, il ne stocke pas directement vos actifs numériques - il stocke plutôt les clés cryptographiques qui vous donnent accès à vos avoirs sur la blockchain.",
      typesTitle: "Types de portefeuilles",
      hotWallets: "Portefeuilles chauds (hot wallets) - Connectés à Internet (applications mobiles, extensions de navigateur comme Phantom, MetaMask)",
      coldWallets: "Portefeuilles froids (cold wallets) - Non connectés à Internet (Ledger, Trezor)",
      desktopWallets: "Portefeuilles de bureau - Applications installées sur votre ordinateur",
      webWallets: "Portefeuilles web - Accessibles via un navigateur web",
      paperWallets: "Portefeuilles papier - Clés privées imprimées sur papier (rarement utilisés aujourd'hui)",
      
      keyConcepts: "Concepts clés",
      privateKey: "Clé privée - Code secret qui prouve votre propriété des crypto-monnaies et vous permet de les dépenser",
      publicKey: "Clé publique - Dérivée de votre clé privée, elle génère votre adresse de réception",
      seedPhrase: "Phrase de récupération (seed phrase) - Série de mots qui peuvent être utilisés pour récupérer vos clés privées",
      address: "Adresse - Identifiant public auquel d'autres personnes peuvent envoyer des crypto-monnaies (similaire à un IBAN)",
      
      walletSecurity: "Sécurité des portefeuilles",
      securityIntro: "La sécurité de votre portefeuille est cruciale. Voici quelques bonnes pratiques :",
      securityTip1: "Ne partagez jamais votre phrase de récupération ou clé privée",
      securityTip2: "Utilisez l'authentification à deux facteurs lorsque c'est possible",
      securityTip3: "Méfiez-vous des escroqueries de phishing",
      securityTip4: "Stockez les montants importants dans des portefeuilles froids",
      securityTip5: "Sauvegardez votre phrase de récupération dans plusieurs endroits physiques sécurisés",
      securityTip6: "Vérifiez régulièrement les autorisations données aux applications et contrats",
      
      popularWallets: "Portefeuilles populaires sur Solana",
      phantom: "Phantom - Extension de navigateur et application mobile populaire",
      solflare: "Solflare - Portefeuille web et extension de navigateur",
      sollet: "Sollet - Portefeuille web développé par Project Serum",
      ledger: "Ledger - Portefeuille matériel compatible avec Solana",
      exodus: "Exodus - Portefeuille multi-crypto avec support Solana",
      
      // Tokens section
      tokensTitle: "Qu'est-ce qu'un Token ?",
      tokensDefinition: "Un token est un actif numérique créé sur une blockchain existante. Sur Solana, les tokens suivent le standard SPL (Solana Program Library), similaire à l'ERC-20 sur Ethereum.",
      tokenTypes: "Types de tokens",
      utilityTokens: "Utility Tokens - Donnent accès à un service ou produit spécifique",
      governanceTokens: "Governance Tokens - Permettent de voter sur les décisions d'un protocole",
      securityTokens: "Security Tokens - Représentent des actifs financiers traditionnels",
      stablecoins: "Stablecoins - Tokens indexés sur une monnaie fiduciaire (USDC, USDT)",
      rewardTokens: "Reward Tokens - Gagnés en participant à un protocole (staking, yield farming)",
      
      splTokens: "SPL Tokens sur Solana",
      splIntro: "Le standard SPL définit comment les tokens fonctionnent sur Solana :",
      splFeature1: "Transactions rapides - Confirmation en quelques secondes",
      splFeature2: "Frais faibles - Coûts de transaction minimes",
      splFeature3: "Interopérabilité - Compatibilité entre toutes les applications Solana",
      splFeature4: "Flexibilité - Support des métadonnées personnalisées",
      
      tokenSecurity: "Sécurité des tokens",
      tokenSecurityIntro: "Points importants à considérer :",
      tokenSecurity1: "Vérifiez toujours l'adresse du contrat du token",
      tokenSecurity2: "Méfiez-vous des tokens inconnus apparaissant dans votre wallet",
      tokenSecurity3: "Ne donnez pas d'autorisations illimitées aux protocoles inconnus",
      tokenSecurity4: "Utilisez des plateformes d'échange réputées",
      tokenSecurity5: "Recherchez le token avant d'investir (audit, équipe, utilité)",
      
      // NFTs section
      nftsTitle: "Qu'est-ce qu'un NFT ?",
      nftsDefinition: "NFT signifie Non-Fungible Token (jeton non fongible). Contrairement aux crypto-monnaies où chaque unité est identique, chaque NFT est unique et ne peut pas être échangé à l'identique avec un autre.",
      nftCharacteristics: "Caractéristiques des NFTs",
      uniqueness: "Unicité - Chaque NFT possède un identifiant unique",
      indivisibility: "Indivisibilité - Un NFT ne peut pas être divisé en parties plus petites",
      ownership: "Propriété vérifiable - La blockchain prouve qui possède le NFT",
      transferability: "Transférabilité - Peut être vendu, acheté ou échangé",
      programmability: "Programmabilité - Peut contenir des fonctionnalités spéciales (royalties, déblocage de contenu)",
      
      nftUseCases: "Cas d'usage des NFTs",
      digitalArt: "Art numérique - Œuvres d'art uniques et collections",
      gaming: "Gaming - Items de jeu, personnages, terrains virtuels",
      collectibles: "Objets de collection - Cartes à collectionner, moments sportifs",
      music: "Musique - Albums, morceaux exclusifs, droits d'auteur",
      realEstate: "Immobilier virtuel - Terrains dans les metaverses",
      identity: "Identité et certification - Diplômes, billets d'événements",
      
      solanaNFTs: "NFTs sur Solana",
      solanaAdvantages: "Avantages de Solana pour les NFTs :",
      advantage1: "Frais de minting très bas (quelques centimes)",
      advantage2: "Transactions instantanées",
      advantage3: "Écosystème en croissance (Metaplex, Magic Eden)",
      advantage4: "Support natif des royalties",
      
      nftSecurity: "Sécurité et NFTs",
      nftSecurityTip1: "Vérifiez l'authenticité de la collection avant d'acheter",
      nftSecurityTip2: "Utilisez des marketplaces vérifiées",
      nftSecurityTip3: "Méfiez-vous des airdrops suspects",
      nftSecurityTip4: "Ne révélez jamais votre seed phrase",
      nftSecurityTip5: "Vérifiez les autorisations données aux applications NFT",
      
      // Token Approvals section
      approvalsTitle: "Qu'est-ce qu'une Token Approval ?",
      approvalsDefinition: "Une token approval (autorisation de token) est une permission que vous donnez à un smart contract ou une application pour dépenser vos tokens en votre nom. C'est nécessaire pour interagir avec les protocoles DeFi, mais peut être dangereux si mal utilisé.",
      
      howApprovalsWork: "Comment fonctionnent les approvals ?",
      approvalStep1: "1. Vous vous connectez à une application DeFi (DEX, protocole de prêt, etc.)",
      approvalStep2: "2. L'application demande une autorisation pour accéder à vos tokens",
      approvalStep3: "3. Vous signez la transaction d'approbation dans votre wallet",
      approvalStep4: "4. Le smart contract peut maintenant dépenser vos tokens selon les conditions définies",
      
      approvalTypes: "Types d'autorisations",
      limitedApproval: "Autorisation limitée - Montant maximum spécifié (recommandé)",
      unlimitedApproval: "Autorisation illimitée - Aucune limite de dépense (risqué)",
      timeBasedApproval: "Autorisation temporelle - Expire après une certaine période",
      
      approvalRisks: "Risques des autorisations",
      riskIntro: "Les autorisations peuvent être dangereuses :",
      risk1: "Smart contract malveillant - Peut vider vos fonds",
      risk2: "Protocole hacké - Les attaquants utilisent vos autorisations",
      risk3: "Autorisations oubliées - Restent actives même si vous n'utilisez plus le protocole",
      risk4: "Phishing - Sites frauduleux demandant des autorisations",
      
      bestPractices: "Bonnes pratiques",
      practice1: "Donnez des autorisations limitées quand c'est possible",
      practice2: "Révoquez les autorisations des protocoles que vous n'utilisez plus",
      practice3: "Vérifiez régulièrement vos autorisations actives",
      practice4: "Ne signez jamais d'autorisations sur des sites suspects",
      practice5: "Utilisez des outils comme Revoke.cash ou notre scanner",
      
      // How to Revoke section
      revokeTitle: "Comment révoquer des autorisations ?",
      revokeIntro: "Révoquer une autorisation supprime la permission donnée à un smart contract d'accéder à vos tokens. C'est une étape importante pour sécuriser votre portefeuille.",
      
      whyRevoke: "Pourquoi révoquer ?",
      whyReason1: "Protocole non utilisé - Vous ne l'utilisez plus depuis longtemps",
      whyReason2: "Suspicion de malveillance - Le protocole semble suspect",
      whyReason3: "Protocole hacké - Le protocole a été compromis",
      whyReason4: "Maintenance préventive - Bonne pratique de sécurité",
      
      revokeSteps: "Étapes pour révoquer avec notre outil",
      step1: "1. Connectez votre portefeuille Phantom",
      step2: "2. Cliquez sur 'Lancer le scan' pour analyser vos autorisations",
      step3: "3. Consultez les contrats malveillants détectés",
      step4: "4. Cliquez sur 'Révoquer les autorisations'",
      step5: "5. Confirmez la transaction dans votre wallet Phantom",
      step6: "6. Attendez la confirmation de la blockchain",
      step7: "7. Vos autorisations sont maintenant révoquées !",
      
      revokeTools: "Autres outils de révocation",
      tool1: "Revoke.cash - Pour Ethereum et autres chains EVM",
      tool2: "Approved.zone - Interface simple pour vérifier les approvals",
      tool3: "Etherscan Token Approvals - Directement sur Etherscan",
      tool4: "Solana Explorer - Pour vérifier les transactions Solana",
      
      revokeTips: "Conseils importants",
      tip1: "Révoquez régulièrement (tous les 3-6 mois)",
      tip2: "Priorisez les autorisations illimitées",
      tip3: "Vérifiez après chaque interaction avec un nouveau protocole",
      tip4: "Gardez une trace des protocoles que vous utilisez",
      tip5: "La révocation coûte des frais de gas (quelques centimes sur Solana)",
      
      // Permit Signatures section
      permitTitle: "Qu'est-ce qu'une Permit Signature ?",
      permitDefinition: "Une permit signature est une méthode permettant d'approuver des dépenses de tokens sans payer de frais de gas. Au lieu d'envoyer une transaction on-chain, vous signez un message off-chain qui autorise une action future.",
      
      permitVsApproval: "Permit vs Approval traditionnelle",
      traditionalApproval: "Approval traditionnelle :",
      traditional1: "Nécessite une transaction on-chain",
      traditional2: "Coûte des frais de gas",
      traditional3: "Visible immédiatement sur la blockchain",
      permitMethod: "Méthode Permit :",
      permit1: "Signature off-chain (pas de transaction)",
      permit2: "Pas de frais de gas pour l'utilisateur",
      permit3: "Activée seulement quand utilisée",
      
      permitBenefits: "Avantages des Permits",
      benefit1: "Économie de gas - Pas de frais pour la signature",
      benefit2: "Meilleure UX - Une seule transaction au lieu de deux",
      benefit3: "Meta-transactions - Quelqu'un d'autre peut payer le gas",
      
      permitRisks: "Risques et précautions",
      permitRiskIntro: "Les permits peuvent être aussi dangereux que les approvals :",
      permitRisk1: "Signature aveugle - Vous ne voyez pas toujours ce que vous signez",
      permitRisk2: "Phishing sophistiqué - Sites frauduleux demandant des signatures",
      permitRisk3: "Validité permanente - Certaines signatures n'expirent jamais",
      permitRisk4: "Difficile à révoquer - Nécessite parfois des actions spécifiques",
      
      permitProtection: "Comment se protéger ?",
      protection1: "Lisez attentivement ce que vous signez",
      protection2: "Vérifiez le domaine du site web",
      protection3: "Utilisez des wallets avec simulation de transaction",
      protection4: "Ne signez jamais sur des sites suspects",
      protection5: "Préférez les signatures avec date d'expiration",
      
      permitOnSolana: "Permits sur Solana",
      solanaPermitInfo: "Sur Solana, le concept est similaire mais implémenté différemment via les Program Derived Addresses (PDA) et les signatures de transactions. Le principe reste le même : autoriser une action future sans transaction immédiate.",
    },
    en: {
      topics: "Topics",
      wallet: "Crypto Wallets",
      tokens: "Tokens",
      nfts: "NFTs",
      tokenApprovals: "Token Approvals",
      howToRevoke: "How to Revoke",
      permitSignatures: "Permit Signatures",
      backToScanner: "Back to scanner",
      learningCenter: "Learning Center",
      selectTopic: "Select a topic from the menu to learn more about cryptocurrency security and permissions management.",
      
      // Wallet section
      walletTitle: "What is a crypto wallet?",
      definitionTitle: "Definition and function",
      walletDefinition: "A crypto wallet is a digital tool that allows you to store, manage, and interact with your cryptocurrencies on a blockchain. Unlike a physical wallet, it doesn't directly store your digital assets - it stores the cryptographic keys that give you access to your holdings on the blockchain.",
      typesTitle: "Types of wallets",
      hotWallets: "Hot wallets - Connected to the internet (mobile apps, browser extensions like Phantom, MetaMask)",
      coldWallets: "Cold wallets - Not connected to the internet (Ledger, Trezor)",
      desktopWallets: "Desktop wallets - Applications installed on your computer",
      webWallets: "Web wallets - Accessible via a web browser",
      paperWallets: "Paper wallets - Private keys printed on paper (rarely used today)",
      
      keyConcepts: "Key concepts",
      privateKey: "Private key - Secret code that proves your ownership of cryptocurrencies and allows you to spend them",
      publicKey: "Public key - Derived from your private key, it generates your receiving address",
      seedPhrase: "Recovery phrase (seed phrase) - Series of words that can be used to recover your private keys",
      address: "Address - Public identifier to which others can send cryptocurrencies (similar to an IBAN)",
      
      walletSecurity: "Wallet security",
      securityIntro: "The security of your wallet is crucial. Here are some best practices:",
      securityTip1: "Never share your recovery phrase or private key",
      securityTip2: "Use two-factor authentication when possible",
      securityTip3: "Beware of phishing scams",
      securityTip4: "Store large amounts in cold wallets",
      securityTip5: "Back up your recovery phrase in multiple secure physical locations",
      securityTip6: "Regularly check permissions given to applications and contracts",
      
      popularWallets: "Popular wallets on Solana",
      phantom: "Phantom - Popular browser extension and mobile app",
      solflare: "Solflare - Web wallet and browser extension",
      sollet: "Sollet - Web wallet developed by Project Serum",
      ledger: "Ledger - Hardware wallet compatible with Solana",
      exodus: "Exodus - Multi-crypto wallet with Solana support",
      
      // Tokens section
      tokensTitle: "What is a Token?",
      tokensDefinition: "A token is a digital asset created on an existing blockchain. On Solana, tokens follow the SPL (Solana Program Library) standard, similar to ERC-20 on Ethereum.",
      tokenTypes: "Types of tokens",
      utilityTokens: "Utility Tokens - Provide access to a specific service or product",
      governanceTokens: "Governance Tokens - Allow voting on protocol decisions",
      securityTokens: "Security Tokens - Represent traditional financial assets",
      stablecoins: "Stablecoins - Tokens pegged to fiat currency (USDC, USDT)",
      rewardTokens: "Reward Tokens - Earned by participating in a protocol (staking, yield farming)",
      
      splTokens: "SPL Tokens on Solana",
      splIntro: "The SPL standard defines how tokens work on Solana:",
      splFeature1: "Fast transactions - Confirmation in seconds",
      splFeature2: "Low fees - Minimal transaction costs",
      splFeature3: "Interoperability - Compatibility across all Solana applications",
      splFeature4: "Flexibility - Support for custom metadata",
      
      tokenSecurity: "Token security",
      tokenSecurityIntro: "Important points to consider:",
      tokenSecurity1: "Always verify the token contract address",
      tokenSecurity2: "Beware of unknown tokens appearing in your wallet",
      tokenSecurity3: "Don't give unlimited permissions to unknown protocols",
      tokenSecurity4: "Use reputable exchange platforms",
      tokenSecurity5: "Research the token before investing (audit, team, utility)",
      
      // NFTs section
      nftsTitle: "What is an NFT?",
      nftsDefinition: "NFT stands for Non-Fungible Token. Unlike cryptocurrencies where each unit is identical, each NFT is unique and cannot be exchanged identically with another.",
      nftCharacteristics: "NFT Characteristics",
      uniqueness: "Uniqueness - Each NFT has a unique identifier",
      indivisibility: "Indivisibility - An NFT cannot be divided into smaller parts",
      ownership: "Verifiable ownership - The blockchain proves who owns the NFT",
      transferability: "Transferability - Can be sold, bought, or traded",
      programmability: "Programmability - Can contain special features (royalties, content unlocking)",
      
      nftUseCases: "NFT Use Cases",
      digitalArt: "Digital art - Unique artworks and collections",
      gaming: "Gaming - Game items, characters, virtual lands",
      collectibles: "Collectibles - Trading cards, sports moments",
      music: "Music - Exclusive albums, tracks, copyrights",
      realEstate: "Virtual real estate - Land in metaverses",
      identity: "Identity and certification - Diplomas, event tickets",
      
      solanaNFTs: "NFTs on Solana",
      solanaAdvantages: "Advantages of Solana for NFTs:",
      advantage1: "Very low minting fees (few cents)",
      advantage2: "Instant transactions",
      advantage3: "Growing ecosystem (Metaplex, Magic Eden)",
      advantage4: "Native royalty support",
      
      nftSecurity: "Security and NFTs",
      nftSecurityTip1: "Verify collection authenticity before buying",
      nftSecurityTip2: "Use verified marketplaces",
      nftSecurityTip3: "Beware of suspicious airdrops",
      nftSecurityTip4: "Never reveal your seed phrase",
      nftSecurityTip5: "Check permissions given to NFT applications",
      
      // Token Approvals section
      approvalsTitle: "What is a Token Approval?",
      approvalsDefinition: "A token approval is a permission you give to a smart contract or application to spend your tokens on your behalf. It's necessary to interact with DeFi protocols, but can be dangerous if misused.",
      
      howApprovalsWork: "How do approvals work?",
      approvalStep1: "1. You connect to a DeFi application (DEX, lending protocol, etc.)",
      approvalStep2: "2. The application requests authorization to access your tokens",
      approvalStep3: "3. You sign the approval transaction in your wallet",
      approvalStep4: "4. The smart contract can now spend your tokens according to defined conditions",
      
      approvalTypes: "Types of approvals",
      limitedApproval: "Limited approval - Maximum amount specified (recommended)",
      unlimitedApproval: "Unlimited approval - No spending limit (risky)",
      timeBasedApproval: "Time-based approval - Expires after a certain period",
      
      approvalRisks: "Approval risks",
      riskIntro: "Approvals can be dangerous:",
      risk1: "Malicious smart contract - Can drain your funds",
      risk2: "Hacked protocol - Attackers use your approvals",
      risk3: "Forgotten approvals - Remain active even if you no longer use the protocol",
      risk4: "Phishing - Fraudulent sites requesting approvals",
      
      bestPractices: "Best practices",
      practice1: "Give limited approvals when possible",
      practice2: "Revoke approvals for protocols you no longer use",
      practice3: "Regularly check your active approvals",
      practice4: "Never sign approvals on suspicious sites",
      practice5: "Use tools like Revoke.cash or our scanner",
      
      // How to Revoke section
      revokeTitle: "How to revoke approvals?",
      revokeIntro: "Revoking an approval removes the permission given to a smart contract to access your tokens. It's an important step to secure your wallet.",
      
      whyRevoke: "Why revoke?",
      whyReason1: "Unused protocol - You haven't used it in a long time",
      whyReason2: "Suspicion of malice - The protocol seems suspicious",
      whyReason3: "Hacked protocol - The protocol has been compromised",
      whyReason4: "Preventive maintenance - Good security practice",
      
      revokeSteps: "Steps to revoke with our tool",
      step1: "1. Connect your Phantom wallet",
      step2: "2. Click 'Start Scan' to analyze your approvals",
      step3: "3. Review the detected malicious contracts",
      step4: "4. Click 'Revoke Permissions'",
      step5: "5. Confirm the transaction in your Phantom wallet",
      step6: "6. Wait for blockchain confirmation",
      step7: "7. Your approvals are now revoked!",
      
      revokeTools: "Other revocation tools",
      tool1: "Revoke.cash - For Ethereum and other EVM chains",
      tool2: "Approved.zone - Simple interface to check approvals",
      tool3: "Etherscan Token Approvals - Directly on Etherscan",
      tool4: "Solana Explorer - To verify Solana transactions",
      
      revokeTips: "Important tips",
      tip1: "Revoke regularly (every 3-6 months)",
      tip2: "Prioritize unlimited approvals",
      tip3: "Check after each interaction with a new protocol",
      tip4: "Keep track of protocols you use",
      tip5: "Revocation costs gas fees (few cents on Solana)",
      
      // Permit Signatures section
      permitTitle: "What is a Permit Signature?",
      permitDefinition: "A permit signature is a method allowing token spending approvals without paying gas fees. Instead of sending an on-chain transaction, you sign an off-chain message that authorizes a future action.",
      
      permitVsApproval: "Permit vs Traditional Approval",
      traditionalApproval: "Traditional Approval:",
      traditional1: "Requires an on-chain transaction",
      traditional2: "Costs gas fees",
      traditional3: "Immediately visible on blockchain",
      permitMethod: "Permit Method:",
      permit1: "Off-chain signature (no transaction)",
      permit2: "No gas fees for user",
      permit3: "Activated only when used",
      
      permitBenefits: "Permit Benefits",
      benefit1: "Gas savings - No fees for signature",
      benefit2: "Better UX - One transaction instead of two",
      benefit3: "Meta-transactions - Someone else can pay the gas",
      
      permitRisks: "Risks and precautions",
      permitRiskIntro: "Permits can be as dangerous as approvals:",
      permitRisk1: "Blind signing - You don't always see what you're signing",
      permitRisk2: "Sophisticated phishing - Fraudulent sites requesting signatures",
      permitRisk3: "Permanent validity - Some signatures never expire",
      permitRisk4: "Difficult to revoke - Sometimes requires specific actions",
      
      permitProtection: "How to protect yourself?",
      protection1: "Carefully read what you're signing",
      protection2: "Verify the website domain",
      protection3: "Use wallets with transaction simulation",
      protection4: "Never sign on suspicious sites",
      protection5: "Prefer signatures with expiration dates",
      
      permitOnSolana: "Permits on Solana",
      solanaPermitInfo: "On Solana, the concept is similar but implemented differently via Program Derived Addresses (PDA) and transaction signatures. The principle remains the same: authorize a future action without immediate transaction.",
    }
  };
  
  const t = language === 'fr' ? translations.fr : translations.en;
  
  const renderWalletContent = () => {
    return (
      <div className="learn-content">
        <h2>{t.walletTitle}</h2>
        
        <div className="learn-subsection">
          <h3>{t.definitionTitle}</h3>
          <p>{t.walletDefinition}</p>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.typesTitle}</h3>
          <ul>
            <li>{t.hotWallets}</li>
            <li>{t.coldWallets}</li>
            <li>{t.desktopWallets}</li>
            <li>{t.webWallets}</li>
            <li>{t.paperWallets}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.keyConcepts}</h3>
          <ul>
            <li><strong>{t.privateKey.split(' - ')[0]}</strong> - {t.privateKey.split(' - ')[1]}</li>
            <li><strong>{t.publicKey.split(' - ')[0]}</strong> - {t.publicKey.split(' - ')[1]}</li>
            <li><strong>{t.seedPhrase.split(' - ')[0]}</strong> - {t.seedPhrase.split(' - ')[1]}</li>
            <li><strong>{t.address.split(' - ')[0]}</strong> - {t.address.split(' - ')[1]}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.walletSecurity}</h3>
          <p>{t.securityIntro}</p>
          <ul>
            <li>✅{t.securityTip1}</li>
            <li>✅{t.securityTip2}</li>
            <li>✅{t.securityTip3}</li>
            <li>✅{t.securityTip4}</li>
            <li>✅{t.securityTip5}</li>
            <li>✅{t.securityTip6}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.popularWallets}</h3>
          <ul>
            <li>🟣 {t.phantom}</li>
            <li>🟠 {t.solflare}</li>
            <li>🔵 {t.sollet}</li>
            <li>🔐 {t.ledger}</li>
            <li>💼 {t.exodus}</li>
          </ul>
        </div>
      </div>
    );
  };
  
  const renderTokensContent = () => {
    return (
      <div className="learn-content">
        <h2>{t.tokensTitle}</h2>
        
        <div className="learn-subsection">
          <p>{t.tokensDefinition}</p>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.tokenTypes}</h3>
          <ul>
            <li><strong>{t.utilityTokens.split(' - ')[0]}</strong> - {t.utilityTokens.split(' - ')[1]}</li>
            <li><strong>{t.governanceTokens.split(' - ')[0]}</strong> - {t.governanceTokens.split(' - ')[1]}</li>
            <li><strong>{t.securityTokens.split(' - ')[0]}</strong> - {t.securityTokens.split(' - ')[1]}</li>
            <li><strong>{t.stablecoins.split(' - ')[0]}</strong> - {t.stablecoins.split(' - ')[1]}</li>
            <li><strong>{t.rewardTokens.split(' - ')[0]}</strong> - {t.rewardTokens.split(' - ')[1]}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.splTokens}</h3>
          <p>{t.splIntro}</p>
          <ul>
            <li>⚡ {t.splFeature1}</li>
            <li>💰 {t.splFeature2}</li>
            <li>🔗 {t.splFeature3}</li>
            <li>🎨 {t.splFeature4}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.tokenSecurity}</h3>
          <p>{t.tokenSecurityIntro}</p>
          <ul>
            <li>✅{t.tokenSecurity1}</li>
            <li>✅{t.tokenSecurity2}</li>
            <li>✅{t.tokenSecurity3}</li>
            <li>✅{t.tokenSecurity4}</li>
            <li>✅{t.tokenSecurity5}</li>
          </ul>
        </div>
      </div>
    );
  };
  
  const renderNFTsContent = () => {
    return (
      <div className="learn-content">
        <h2>{t.nftsTitle}</h2>
        
        <div className="learn-subsection">
          <p>{t.nftsDefinition}</p>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.nftCharacteristics}</h3>
          <ul>
            <li><strong>{t.uniqueness.split(' - ')[0]}</strong> - {t.uniqueness.split(' - ')[1]}</li>
            <li><strong>{t.indivisibility.split(' - ')[0]}</strong> - {t.indivisibility.split(' - ')[1]}</li>
            <li><strong>{t.ownership.split(' - ')[0]}</strong> - {t.ownership.split(' - ')[1]}</li>
            <li><strong>{t.transferability.split(' - ')[0]}</strong> - {t.transferability.split(' - ')[1]}</li>
            <li><strong>{t.programmability.split(' - ')[0]}</strong> - {t.programmability.split(' - ')[1]}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.nftUseCases}</h3>
          <ul>
            <li>🎨 <strong>{t.digitalArt.split(' - ')[0]}</strong> - {t.digitalArt.split(' - ')[1]}</li>
            <li>🎮 <strong>{t.gaming.split(' - ')[0]}</strong> - {t.gaming.split(' - ')[1]}</li>
            <li>🏆 <strong>{t.collectibles.split(' - ')[0]}</strong> - {t.collectibles.split(' - ')[1]}</li>
            <li>🎵 <strong>{t.music.split(' - ')[0]}</strong> - {t.music.split(' - ')[1]}</li>
            <li>🏠 <strong>{t.realEstate.split(' - ')[0]}</strong> - {t.realEstate.split(' - ')[1]}</li>
            <li>🎓 <strong>{t.identity.split(' - ')[0]}</strong> - {t.identity.split(' - ')[1]}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.solanaNFTs}</h3>
          <p>{t.solanaAdvantages}</p>
          <ul>
            <li>💸 {t.advantage1}</li>
            <li>⚡ {t.advantage2}</li>
            <li>🌱 {t.advantage3}</li>
            <li>💎 {t.advantage4}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.nftSecurity}</h3>
          <ul>
            <li>✅{t.nftSecurityTip1}</li>
            <li>✅ {t.nftSecurityTip2}</li>
            <li>✅ {t.nftSecurityTip3}</li>
            <li>✅ {t.nftSecurityTip4}</li>
            <li>✅ {t.nftSecurityTip5}</li>
          </ul>
        </div>
      </div>
    );
  };
  
  const renderApprovalsContent = () => {
    return (
      <div className="learn-content">
        <h2>{t.approvalsTitle}</h2>
        
        <div className="learn-subsection">
          <p>{t.approvalsDefinition}</p>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.howApprovalsWork}</h3>
          <ul>
            <li>{t.approvalStep1}</li>
            <li>{t.approvalStep2}</li>
            <li>{t.approvalStep3}</li>
            <li>{t.approvalStep4}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.approvalTypes}</h3>
          <ul>
            <li>✅ <strong>{t.limitedApproval.split(' - ')[0]}</strong> - {t.limitedApproval.split(' - ')[1]}</li>
            <li>⚠️ <strong>{t.unlimitedApproval.split(' - ')[0]}</strong> - {t.unlimitedApproval.split(' - ')[1]}</li>
            <li>⏰ <strong>{t.timeBasedApproval.split(' - ')[0]}</strong> - {t.timeBasedApproval.split(' - ')[1]}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.approvalRisks}</h3>
          <p>{t.riskIntro}</p>
          <ul>
            <li>🚨 {t.risk1}</li>
            <li>🚨 {t.risk2}</li>
            <li>🚨 {t.risk3}</li>
            <li>🚨 {t.risk4}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.bestPractices}</h3>
          <ul>
            <li>✅{t.practice1}</li>
            <li>✅{t.practice2}</li>
            <li>✅{t.practice3}</li>
            <li>✅{t.practice4}</li>
            <li>✅{t.practice5}</li>
          </ul>
        </div>
      </div>
    );
  };
  
  const renderHowToRevokeContent = () => {
    return (
      <div className="learn-content">
        <h2>{t.revokeTitle}</h2>
        
        <div className="learn-subsection">
          <p>{t.revokeIntro}</p>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.whyRevoke}</h3>
          <ul>
            <li>🔴 {t.whyReason1}</li>
            <li>🔴 {t.whyReason2}</li>
            <li>🔴 {t.whyReason3}</li>
            <li>🔴 {t.whyReason4}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.revokeSteps}</h3>
          <ul>
            <li>{t.step1}</li>
            <li>{t.step2}</li>
            <li>{t.step3}</li>
            <li>{t.step4}</li>
            <li>{t.step5}</li>
            <li>{t.step6}</li>
            <li>{t.step7}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.revokeTools}</h3>
          <ul>
            <li>🔧 {t.tool1}</li>
            <li>🔧 {t.tool2}</li>
            <li>🔧 {t.tool3}</li>
            <li>🔧 {t.tool4}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.revokeTips}</h3>
          <ul>
            <li>💡 {t.tip1}</li>
            <li>💡 {t.tip2}</li>
            <li>💡 {t.tip3}</li>
            <li>💡 {t.tip4}</li>
            <li>💡 {t.tip5}</li>
          </ul>
        </div>
      </div>
    );
  };
  
  const renderPermitContent = () => {
    return (
      <div className="learn-content">
        <h2>{t.permitTitle}</h2>
        
        <div className="learn-subsection">
          <p>{t.permitDefinition}</p>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.permitVsApproval}</h3>
          <div className="comparison-grid">
            <div className="comparison-item">
              <h4>{t.traditionalApproval}</h4>
              <ul>
                <li>❌ {t.traditional1}</li>
                <li>❌ {t.traditional2}</li>
                <li>✅{t.traditional3}</li>
              </ul>
            </div>
            <div className="comparison-item">
              <h4>{t.permitMethod}</h4>
              <ul>
                <li>✅{t.permit1}</li>
                <li>✅{t.permit2}</li>
                <li>⚠️ {t.permit3}</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.permitBenefits}</h3>
          <ul>
            <li>💰 {t.benefit1}</li>
            <li>✨ {t.benefit2}</li>
            <li>🎁 {t.benefit3}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.permitRisks}</h3>
          <p>{t.permitRiskIntro}</p>
          <ul>
            <li>⚠️ {t.permitRisk1}</li>
            <li>⚠️ {t.permitRisk2}</li>
            <li>⚠️ {t.permitRisk3}</li>
            <li>⚠️ {t.permitRisk4}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.permitProtection}</h3>
          <ul>
            <li>🛡️ {t.protection1}</li>
            <li>🛡️ {t.protection2}</li>
            <li>🛡️ {t.protection3}</li>
            <li>🛡️ {t.protection4}</li>
            <li>🛡️ {t.protection5}</li>
          </ul>
        </div>
        
        <div className="learn-subsection">
          <h3>{t.permitOnSolana}</h3>
          <p>{t.solanaPermitInfo}</p>
        </div>
      </div>
    );
  };
  
  const renderContent = () => {
    switch (learnTopic) {
      case 'wallet':
        return renderWalletContent();
      case 'tokens':
        return renderTokensContent();
      case 'nft':
        return renderNFTsContent();
      case 'token-approvals':
        return renderApprovalsContent();
      case 'how-to-revoke':
        return renderHowToRevokeContent();
      case 'permit-signatures':
        return renderPermitContent();
      default:
        return (
          <div className="learn-overview">
            <h2>{t.learningCenter}</h2>
            <p>{t.selectTopic}</p>
            
            <div className="learn-topics-grid">
              <div className="learn-topic-card" onClick={() => setLearnTopic('wallet')}>
                <div className="topic-icon">🔐</div>
                <h3>{t.wallet}</h3>
                <p>{language === 'fr' ? 'Comprendre comment fonctionnent les portefeuilles et comment les sécuriser' : 'Understand how wallets work and how to secure them'}</p>
              </div>
              
              <div className="learn-topic-card" onClick={() => setLearnTopic('tokens')}>
                <div className="topic-icon">🪙</div>
                <h3>{t.tokens}</h3>
                <p>{language === 'fr' ? 'Tout savoir sur les différents types de tokens et leur fonctionnement' : 'Learn about different types of tokens and how they work'}</p>
              </div>
              
              <div className="learn-topic-card" onClick={() => setLearnTopic('nft')}>
                <div className="topic-icon">🖼️</div>
                <h3>{t.nfts}</h3>
                <p>{language === 'fr' ? 'Découvrir les tokens non fongibles et leurs utilisations' : 'Discover non-fungible tokens and their uses'}</p>
              </div>
              
              <div className="learn-topic-card" onClick={() => setLearnTopic('token-approvals')}>
                <div className="topic-icon">✅</div>
                <h3>{t.tokenApprovals}</h3>
                <p>{language === 'fr' ? 'Comprendre les autorisations de tokens et leurs implications' : 'Understand token approvals and their implications'}</p>
              </div>
              
              <div className="learn-topic-card" onClick={() => setLearnTopic('how-to-revoke')}>
                <div className="topic-icon">🔄</div>
                <h3>{t.howToRevoke}</h3>
                <p>{language === 'fr' ? 'Guide pas à pas pour révoquer les autorisations' : 'Step-by-step guide to revoke permissions'}</p>
              </div>
              
              <div className="learn-topic-card" onClick={() => setLearnTopic('permit-signatures')}>
                <div className="topic-icon">✍️</div>
                <h3>{t.permitSignatures}</h3>
                <p>{language === 'fr' ? 'Comprendre les autorisations par signature' : 'Understand authorization by signature'}</p>
              </div>
            </div>
          </div>
        );
    }
  };
  
  return (
    <div className="learn-section-container">
      <div className="learn-sidebar">
        <h3>{t.topics}</h3>
        <ul>
          <li 
            className={learnTopic === 'wallet' ? 'active' : ''}
            onClick={() => setLearnTopic('wallet')}
          >
            🔐 {t.wallet}
          </li>
          <li 
            className={learnTopic === 'tokens' ? 'active' : ''}
            onClick={() => setLearnTopic('tokens')}
          >
            🪙 {t.tokens}
          </li>
          <li 
            className={learnTopic === 'nft' ? 'active' : ''}
            onClick={() => setLearnTopic('nft')}
          >
            🖼️ {t.nfts}
          </li>
          <li 
            className={learnTopic === 'token-approvals' ? 'active' : ''}
            onClick={() => setLearnTopic('token-approvals')}
          >
            ✅ {t.tokenApprovals}
          </li>
          <li 
            className={learnTopic === 'how-to-revoke' ? 'active' : ''}
            onClick={() => setLearnTopic('how-to-revoke')}
          >
            🔄 {t.howToRevoke}
          </li>
          <li 
            className={learnTopic === 'permit-signatures' ? 'active' : ''}
            onClick={() => setLearnTopic('permit-signatures')}
          >
            ✍️ {t.permitSignatures}
          </li>
        </ul>
        <div className="sidebar-cta">
          <button className="scan-button" onClick={onHomeSectionOpen}>
            {t.backToScanner}
          </button>
        </div>
      </div>
      <div className="learn-main">
        {renderContent()}
      </div>
    </div>
  );
};

export default LearnSection;