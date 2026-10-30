import appworks from "@/assets/logos/appworks.png.asset.json";
import spark from "@/assets/logos/huawei-spark.png.asset.json";
import jumpstarter from "@/assets/logos/jumpstarter.png.asset.json";
import slingshot from "@/assets/logos/slingshot-100.png.asset.json";
import g500 from "@/assets/logos/500-global.png.asset.json";
import huawei from "@/assets/logos/huawei.png.asset.json";
import tencent from "@/assets/logos/tencent-cloud.png.asset.json";
import ant from "@/assets/logos/ant-group.png.asset.json";
import aws from "@/assets/logos/aws.png.asset.json";
import alibaba from "@/assets/logos/alibaba-cloud.png.asset.json";
import jp from "@/assets/logos/jp-games.png.asset.json";
import pingcap from "@/assets/logos/pingcap.png.asset.json";
import certik from "@/assets/logos/certik.png.asset.json";
import pccw from "@/assets/logos/partner-mark.png.asset.json";
import viu from "@/assets/logos/viu.png.asset.json";
import st from "@/assets/logos/st-engineering.png.asset.json";

const AWARDS = [
  ["AppWorks", appworks.url], ["Huawei Spark Top 15", spark.url], ["Jumpstarter Top 30", jumpstarter.url],
  ["Slingshot Top 100", slingshot.url], ["500 Global", g500.url],
];
const PARTNERS = [
  ["Huawei Cloud", huawei.url], ["Tencent Cloud", tencent.url], ["Ant Group", ant.url], ["AWS", aws.url],
  ["Alibaba Cloud", alibaba.url], ["JP Games", jp.url], ["PingCAP", pingcap.url], ["CertiK", certik.url],
  ["PCCW", pccw.url], ["Viu", viu.url], ["ST Engineering", st.url],
];
const logo = "h-7 w-auto object-contain opacity-50 grayscale transition hover:opacity-100 [filter:brightness(0)_invert(1)]";

export function AwardsStrip() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="reveal mb-6 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Awards & recognition</p>
      <div className="reveal flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
        {AWARDS.map(([n, u]) => <img key={n} src={u} alt={n} loading="lazy" className={logo} />)}
      </div>
    </section>
  );
}

export function PartnerMarquee() {
  const row = [...PARTNERS, ...PARTNERS];
  return (
    <section className="py-12">
      <div className="reveal mx-auto max-w-2xl px-6 text-center">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-primary">Proven partnerships</p>
        <h2 className="text-3xl text-foreground md:text-4xl">Trusted by global industry leaders</h2>
        <p className="mt-3 text-sm text-muted-foreground">Collaborating with established technology and industry organisations across global markets.</p>
      </div>
      <div className="mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee flex w-max items-center gap-16">
          {row.map(([n, u], i) => <img key={i} src={u} alt={i < PARTNERS.length ? n : ""} aria-hidden={i >= PARTNERS.length} loading="lazy" className={logo} />)}
        </div>
      </div>
    </section>
  );
}
