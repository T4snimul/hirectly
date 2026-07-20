import Container from "~/components/container";
import Header from "~/components/header";
import { Outlet } from "react-router";
import Footer from "~/components/footer";

export default function Register() {
  return (
    <>
      <Container>
        <Outlet />
      </Container>
      <Footer />
    </>
  );
}
