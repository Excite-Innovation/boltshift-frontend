import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "react-email";

import { AppBadge } from "@/email/components/app-badge";
import { EmailFooter } from "@/email/components/email-footer";
import { EmailLogo } from "@/email/components/email-logo";
import { EmailCard } from "@/email/components/email-card";
import {
  ProductCard,
  type WelcomeProduct,
} from "@/email/components/product-card";
import { EMAIL_ASSETS } from "@/email/components/email-assets";

type WelcomeEmailProps = {
  firstName?: string;
  email: string;
  password?: string;
  supportEmail?: string;
  supportPhone?: string;
  loginUrl?: string;
  shopUrl?: string;
  siteUrl?: string;
  products?: WelcomeProduct[];
  companyAddress?: string;
};

const defaultProducts: WelcomeProduct[] = [
  {
    title: "Contemporary Accent Lamp",
    imageSrc: EMAIL_ASSETS.welcomeProductImage,
    rating: "4.8",
    reviewCount: "12.4k reviews",
    price: 54000,
  },
  {
    title: "Contemporary Accent Watch",
    imageSrc: EMAIL_ASSETS.welcomeProductImage,
    rating: "4.9",
    reviewCount: "9.8k reviews",
    price: 12000,
  },
  {
    title: "Contemporary Accent Denim",
    imageSrc: EMAIL_ASSETS.welcomeProductImage,
    rating: "4.7",
    reviewCount: "8.2k reviews",
    price: 45000,
  },
];

export function WelcomeEmail({
  firstName = "",
  email,
  password = "",
  supportEmail = "help@sellexbiz.com",
  supportPhone = "+254 700 111 111",
  loginUrl = "/sign-in",
  shopUrl = "/catalog",
  siteUrl = "http://localhost:3000",
  products = defaultProducts,
  companyAddress = "Block F Neema Court, Ngong Rd Nairobi"
}: WelcomeEmailProps) {
  const absoluteLoginUrl = loginUrl.startsWith("http")
    ? loginUrl
    : `${siteUrl}${loginUrl}`;
  const absoluteShopUrl = shopUrl.startsWith("http")
    ? shopUrl
    : `${siteUrl}${shopUrl}`;
  const wrapTextStyle = {
    wordBreak: "break-word",
    overflowWrap: "anywhere",
    whiteSpace: "normal",
  } as const;

  return (
    <Html lang="en">
      <Head />
      <Preview>
        Welcome to Sellex, {firstName}. Your account is ready.
      </Preview>
      <Body
        style={{
          margin: 0,
          padding: "24px 0",
          backgroundColor: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <Container
          style={{
            width: "100%",
            maxWidth: 640,
            margin: "0 auto",
          }}
        >
          <EmailCard
            style={{
              width: "100%",
              border: "1px solid #e5e7eb",
              borderRadius: 24,
              padding: "48px 32px",
              backgroundColor: "#ffffff",
            }}
          >
            <EmailLogo siteUrl={siteUrl} />
            <Section style={{ padding: "0 0 32px" }}>
              <Heading
                style={{
                  fontSize: 30,
                  lineHeight: "38px",
                  color: "#101828",
                  fontWeight: 600,
                  textAlign: "left",
                  ...wrapTextStyle,
                }}
              >
                Welcome to Sellex Shopper - Let&apos;s Get Started!
              </Heading>

              <Text
                style={{
                  fontSize: 16,
                  lineHeight: "24px",
                  color: "#101828",
                  ...wrapTextStyle,
                }}
              >
                Welcome to Sellex Shopper, {firstName}. We&apos;re excited to have
                you on board.
                <br />
                <br />
                Get ready to discover an amazing selection of products,
                unbeatable deals, and top-notch service.
                <br />
                <br />
                To start shopping, simply log in using:
              </Text>

              <EmailCard>
                <Text
                  style={{
                    color: "#344054",
                    fontWeight: 700,
                    fontSize: "16px",
                    lineHeight: "24px",
                    ...wrapTextStyle,
                  }}
                >
                  Email: {email}
                  <br />
                  Temporary Password: {password}
                  <br />
                  Login:{" "}
                  <Link
                    href={absoluteLoginUrl}
                    style={{ color: "#344054", textDecoration: "underline" }}
                  >
                    Sign in
                  </Link>
                </Text>
              </EmailCard>

              <Text
                style={{
                  color: "#344054",
                  ...wrapTextStyle,
                }}
              >
                Visit{" "}
                <Link
                  href={absoluteShopUrl}
                  style={{ color: "#344054", textDecoration: "underline" }}
                >
                  sellexbiz.com
                </Link>{" "}
                now and explore!
                <br />
                <br />
                If you have any questions, our support team is here to help at{" "}
                <Link
                  href={`mailto:${supportEmail}`}
                  style={{ color: "#344054", textDecoration: "underline" }}
                >
                  {supportEmail}
                </Link>{" "}
                or{" "}
                <span style={{ textDecoration: "underline" }}>
                  {supportPhone}
                </span>
                <br />
                <br />
                Happy shopping!
                <br />
                <br />
                Best regards,
                <br />
                The Sellex Team
                <br />
                <br />
                P.S. Follow us on for updates and more.
              </Text>
            </Section>

            <Section style={{ padding: "0 0 16px" }}>
              <Heading
                style={{
                  fontSize: 24,
                  fontWeight: 600,
                  lineHeight: "32px",
                  color: "#111827",
                  ...wrapTextStyle,
                }}
              >
                Hot Deal Today
              </Heading>

              <Row style={{ width: "100%" }}>
                {products[0] && (
                  <Column style={{ width: 160, paddingRight: 16 }}>
                    <ProductCard product={products[0]} siteUrl={siteUrl} />
                  </Column>
                )}
                {products[1] && (
                  <Column style={{ width: 160, paddingRight: 16 }}>
                    <ProductCard product={products[1]} siteUrl={siteUrl} />
                  </Column>
                )}
                {products[2] && (
                  <Column style={{ width: 160 }}>
                    <ProductCard product={products[2]} siteUrl={siteUrl} />
                  </Column>
                )}
              </Row>
            </Section>

            <Section style={{ padding: "0 24px" }}>
              <EmailCard>
                <Heading
                  style={{
                    fontSize: 16,
                    fontWeight: 500,
                    lineHeight: "24px",
                    color: "#101828",
                    ...wrapTextStyle,
                  }}
                >
                  Download the app
                </Heading>
                <Text
                  style={{
                    fontSize: 14,
                    lineHeight: "20px",
                    color: "#475467",
                    ...wrapTextStyle,
                  }}
                >
                  Get the most of Sellex Shopper by installing our free mobile app.
                </Text>
                <Row width="auto" style={{ margin: "0 auto" }}>
                  <Column style={{ paddingRight: 10 }}>
                    <AppBadge variant="appStore" />
                  </Column>
                  <Column>
                    <AppBadge variant="googlePlay" />
                  </Column>
                </Row>
              </EmailCard>
              <Section style={{ paddingTop: "48px" }}>
                <Text
                  style={{
                    fontSize: 14,
                    lineHeight: "20px",
                    color: "#475467",
                    ...wrapTextStyle,
                  }}
                >
                  Thank you for using Sellex Shopper. We appreciate your trust in us
                  and are committed to providing you with a secure and reliable
                  experience.
                </Text>
                <EmailFooter
                  siteUrl={siteUrl}
                  supportEmail={supportEmail}
                  supportPhone={supportPhone}
                  companyAddress={companyAddress}
                  copyrightText="© 2023 Excite! Innovation Company, Block F Neema Court, Ngong Rd Nairobi"
                  socialLinks={{
                    twitter: "https://twitter.com/excitecompany",
                    facebook: "https://www.facebook.com/",
                    instagram: "https://www.instagram.com/excitecompany",
                  }}
                />
              </Section>
            </Section>
          </EmailCard>
        </Container>
      </Body>
    </Html>
  );
}

export default WelcomeEmail;
