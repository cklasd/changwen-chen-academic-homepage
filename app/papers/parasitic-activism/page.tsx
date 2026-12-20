import { parasiticActivism as paper } from "../../publications";
import PaperPage, { paperMetadata } from "../Paper";

export const metadata = paperMetadata(paper);

const bibtex = String.raw`@article{wang2026parasitic,
  title={Parasitic activism: Grassroots electronics repair in and against big tech},
  author={Wang, Yifan and Chen, Changwen},
  journal={New Media \& Society},
  volume={28},
  number={11},
  pages={5902--5922},
  year={2026},
  doi={10.1177/14614448251403488}
}`;

export default function Page() {
  return (
    <PaperPage
      paper={paper}
      bibtex={bibtex}
      english={
        <>
          <h3>Guiding Questions</h3>
          <ul>
            <li>As major tech companies make smartphones harder and costlier to fix through encrypted components and restricted parts, how do independent repairers in Shenzhen&#39;s Huaqiangbei keep finding workarounds?</li>
            <li>Beyond Western legislative Right-to-Repair campaigns, what does grassroots electronics repair in China tell us about device ownership, electronic waste, and everyday resistance against Big Tech?</li>
            <li>When ordinary technicians rely on the very supply chains they push back against, how should we understand what activism and resistance look like today?</li>
          </ul>
          <h3>Fieldwork and Methods</h3>
          <p>Between January and May 2024, we spent five months conducting fieldwork in Shenzhen&#39;s Feiyang Communications Market (飞扬通讯市场), one of Huaqiangbei&#39;s largest hubs for secondhand smartphone trading and repair. We carried out three weeklong on-site visits, spending afternoons and evenings beside technicians at crowded repair stalls. We also interviewed independent repairers, secondhand phone traders, apprentices, and customers, and followed Huaqiangbei repair tutorials and community discussions on Douyin and Kuaishou.</p>
          <h3>Everyday Fixes Against Corporate Repair Restrictions</h3>
          <p>In the United States and Europe, pushback against corporate repair monopolies centers on Right-to-Repair campaigns through legislation, lawsuits, and consumer advocacy. In Huaqiangbei, technicians seldom describe themselves as activists, and they work outside formal policy channels. Through low-cost, hands-on solutions, they repeatedly sidestep corporate repair locks:</p>
          <ol>
            <li>&quot;IC moving&quot; (芯片搬板): Apple paired iPhone 13 screens and Face ID modules to encrypted firmware chips so third-party replacements would disable key features. Technicians like A-Bin countered this by desoldering the original encryption chip from a broken display and re-soldering it onto a replacement screen. At the end of a Douyin walkthrough, A-Bin laughed into the camera: &quot;You can encrypt it. We can crack it.&quot;</li>
            <li>&quot;Slot-opening&quot; (美版机开卡槽): In 2022, Apple removed physical SIM trays from US iPhone 14 and newer models, leaving only e-SIMs. Because retired US phones exported to China could no longer connect to local carriers, Huaqiangbei repairers developed a three-step modification: milling a slot into the side frame, producing custom flexible circuit boards to read physical SIMs, and soldering them onto motherboard contacts. Large numbers of discarded US handsets returned to secondhand circulation.</li>
            <li>Homemade tools: Technicians frequently improvise equipment from ordinary items. They turn screenless smartphones with plastic covers into display testers, wire desktop computer fans to AAA batteries as solder coolers, and use pointed cosmetic swabs to clean camera lenses.</li>
          </ol>
          <h3>Dependence on Global Supply Chains</h3>
          <p>Huaqiangbei&#39;s repair community cannot be romanticized as a separate world outside global tech capital. Its ability to bypass corporate restrictions depends directly on four links to the electronics industry:</p>
          <ol>
            <li>Factory-floor skills: Many technicians previously worked on electronics assembly lines in Shenzhen and Dongguan, gaining the millimeter-level precision required for microchip soldering.</li>
            <li>Insider technical knowledge: Technicians draw on personal ties with workers inside brand-name factories, and larger shops sometimes send staff into factories temporarily to learn new specifications and circuit layouts. These findings soon circulate across Douyin and Kuaishou.</li>
            <li>Flexible local manufacturing: Close relationships with nearby small factories allow technicians to prototype and order small batches of custom flex cables and cracking tools within weeks.</li>
            <li>A global secondhand hub: Because used smartphones from around the world stop in Huaqiangbei for refurbishment before resale, concentrated demand makes even niche repair tools commercially viable.</li>
          </ol>
          <h3>Why We Call It &quot;Parasitic Activism&quot;</h3>
          <p>Drawing on philosopher Michel Serres&#39; account of the parasite, we introduce the concept of &quot;parasitic activism&quot; to analyze everyday resistance that works from within dominant infrastructures. Repair technicians rely on the skills, leaked knowledge, and trade flows built by global tech companies, and use those same channels to weaken repair monopolies and extend handset lifespans. The interdependence works in both directions: tech brands also gain indirect benefits when secondhand markets widen their user base and generate demand for accessories and services. Recognizing this entanglement helps media studies move past a sharp divide between pure opposition and compliance, showing how marginalized actors in the Global South challenge corporate control from inside the supply chains they inhabit.</p>
        </>
      }
      chinese={
        <>
          <blockquote>
            <p><strong>导读问题</strong></p>
            <ol>
              <li>苹果等科技大厂不断给手机零件加密，深圳华强北的维修师傅怎么还能不断破解？</li>
              <li>面对手机越修越贵、“计划性淘汰”和电子垃圾问题，华强北的民间维修提供了怎样的另一种可能？</li>
              <li>既离不开大厂供应链，又在不断绕开大厂限制，华强北的维修实践如何帮我们重新理解今天的“反抗”？</li>
            </ol>
          </blockquote>
          <h3>华强北手机维修与“寄生式行动主义”</h3>
          <p>如今的智能手机越来越难修。屏幕摔碎或电池老化后，如果找第三方小店更换配件，手机常常会弹窗报错，甚至锁死面容 ID。大厂通过给零部件加密、绑定序列号、限制电路图纸流通，把维修权限牢牢握在官方售后手里。消费者要么花高价走官方维修，要么提前换新机。这带来高昂的使用成本，引发了关于设备所有权的争论，也加速了电子垃圾的产生。</p>
          <p>欧美针对这类问题出现了“维修权（Right to Repair）”运动，主要通过推动立法、诉讼和公众倡议，要求企业开放零件与技术资料。我们在深圳华强北观察到另一种做法。2024 年 1 月到 5 月，我们在华强北最大的二手手机交易和维修市场之一——飞扬通讯市场做了五个月的田野调查。我们分三次集中蹲点，每天下午到晚上待在拥挤的维修档口里，观察师傅收机、配料、拆焊主板，访谈了维修师傅、二手商贩、学徒和顾客，也长期追踪了他们在抖音和快手发布的维修教学视频。</p>
          <h4>一、绕开大厂限制的日常破解</h4>
          <p>华强北的维修师傅大多不把自己看作社会运动参与者，日常工作首先是为了做生意、养家糊口。在修机现场，他们摸索出一批低成本、可复制的动手方案，一次次绕过了厂商设下的技术限制：</p>
          <ol>
            <li>“搬 IC”（芯片搬板）：苹果在 iPhone 13 的屏幕与面容识别模块中加入了加密芯片，非官方换屏会导致功能失效。华强北师傅的办法，是将原装碎屏上的加密芯片拆焊下来，重新植焊到第三方新屏幕上，使新屏幕通过系统校验。抖音上一位叫阿斌的师傅演示完整个流程后，对着镜头调侃说：“对不起苹果，华强北又让你失望了——你加密，我破解。”</li>
            <li>“开卡槽”改装美版手机：从 2022 年起，苹果取消了美版 iPhone 14 及后续机型的实体 SIM 卡槽，仅保留 e-SIM。以往大量美国淘汰的旧手机会运往中国翻新再卖，没有实体卡槽后，这些手机在国内和许多海外市场无法直接插卡使用。华强北很快摸索出三步改装法：在机身侧框铣出卡槽，定制读取实体卡的柔性排线，再焊接到主板通信触点上。大批退役美版手机由此重新进入二手流通市场，避免了过早报废。</li>
            <li>改装土法工具：档口里常见师傅用日常物件凑出顺手的设备。有人给拆掉屏幕的旧手机套上塑料壳，做成屏幕测试仪；有人把台式机散热风扇接上 7 号电池，给刚焊完的主板降温；也有人用尖头化妆棉签清洁摄像头镜片。</li>
          </ol>
          <h4>二、维修实践对全球供应链的依赖</h4>
          <p>我们无意把华强北描写成脱离资本体系的纯粹民间反叛。田野调查让我们清楚地看到，华强北之所以能不断破解科技巨头的限制，很大程度上依赖于它所处的全球电子制造业供应链。这种关联具体体现在四个方面：</p>
          <p>第一，手艺源于工厂流水线。我们访谈的许多维修师傅，早年曾在深圳、东莞的电子厂工作。主板拆焊芯片需要在毫米级空间里稳定操作，这份熟练度来自珠三角制造业长期积累的技工基础。</p>
          <p>第二，技术信息依靠熟人网络流动。不少师傅与品牌代工厂的工人有私交，部分规模较大的档口甚至会安排人进厂短期打工，摸清最新机型的电路规格和生产细节，再通过抖音、快手视频把破解经验分享到行内。</p>
          <p>第三，专用配件离不开深圳本地的小工厂。当维修需要新的柔性排线或特制治具时，师傅找熟悉的本地供应商合作，几周就能小批量打样并迭代改版。</p>
          <p>第四，华强北作为全球二手手机的中转枢纽，聚集了庞大的维修需求。一位从业多年的老陆师傅告诉我们，世界各地流转的二手手机，很多都要先运到华强北修好才能卖去下一站。这种高度集中的需求，让最冷门的专用破解工具也能在市场上活下来。</p>
          <h4>三、我们为什么提出“寄生式行动主义”</h4>
          <p>面对这种一边依附大厂供应链、一边拆解大厂控制的复杂局面，我们借用法国哲学家米歇尔·塞尔（Michel Serres）关于“寄生”的讨论，在这篇发表于 <em>New Media &amp; Society</em> 的论文中提出了“寄生式行动主义（parasitic activism）”的概念。</p>
          <p>在很多人的印象里，抗争意味着站到既有体系外面发起公开对抗或推动立法。华强北的例子呈现出另一种可能：当普通人无力脱离跨国科技资本和全球供应链，也缺乏正式的立法游说渠道时，他们可以留在体系内部，借用、分流和改造大厂搭建起来的技能、信息与物流网络，在日常操作中一点点削弱垄断限制。这种关系甚至是双向的：大厂同样从华强北的二手生态中获益，因为活跃的二手市场扩大了品牌用户规模，带动了软件和配件需求。</p>
          <p>尽管充满纠缠与矛盾，华强北的维修实践依然带来了实实在在的后果：它延长了大量电子产品的寿命，削弱了“用坏即换”的计划性淘汰，也维系着庞大底层技工群体的生计。如果说欧美的“维修权”运动着力于通过法律改写规则，华强北的师傅们则通过具体的手工破解，让垄断规则在实际使用中失去效力。看清这种夹杂着依附与博弈的日常实践，有助于我们更贴近现实地理解今天的技术政治。</p>
          <hr />
          <h3>参考文献与原文链接</h3>
          <ul>
            <li>Wang, Y., &amp; Chen, C. (2025/2026). Parasitic activism: Grassroots electronics repair in and against big tech. <em>New Media &amp; Society</em>, 28(11), 5902–5922. <a href="https://doi.org/10.1177/14614448251403488">https://doi.org/10.1177/14614448251403488</a></li>
            <li>姊妹篇开放全文：Wang, Y., &amp; Chen, C. (2024). The Unauthorized Repair of the World. <em>e-flux Journal</em>, #146. <a href="https://www.e-flux.com/journal/146/613173/the-unauthorized-repair-of-the-world">https://www.e-flux.com/journal/146/613173/the-unauthorized-repair-of-the-world</a></li>
          </ul>
        </>
      }
    />
  );
}
