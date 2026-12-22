import { Anchor, Container, Stack, Text, Title } from "@mantine/core";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <Container size="sm" py="xl">
      <Stack align="center" gap="sm">
        <Title order={1}>{t("notFound.title")}</Title>
        <Text>{t("notFound.subtitle")}</Text>
        <Text>
          {`${t("notFound.hint")} `}
          <Anchor component={Link} to="/">
            {t("notFound.homeLink")}
          </Anchor>
        </Text>
      </Stack>
    </Container>
  );
};

export default NotFoundPage;
