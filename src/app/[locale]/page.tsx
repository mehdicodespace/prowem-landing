import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import Services from "@/components/Services";
import Paperwork from "@/components/Paperwork";
import Events from "@/components/Events";
import Organized from "@/components/Organized";
import Stats from "@/components/Stats";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default async function Page(props: any) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const locale = params.locale;

  return (
    <div id="wrapper">
      <Header locale={locale} menu={searchParams.menu} />
      <Hero locale={locale} />
      <Partners locale={locale} />
      <Services locale={locale} />
      <Paperwork />
      <Events locale={locale} status={searchParams.status} />
      <Organized locale={locale} />
      <Stats locale={locale} />
      <Cta locale={locale} />
      <Faq locale={locale} open={searchParams.faq} />
      <Footer locale={locale} />
    </div>
  );
}
