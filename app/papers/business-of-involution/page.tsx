import { businessOfInvolution as paper } from "../../publications";
import PaperPage, { paperMetadata } from "../Paper";

export const metadata = paperMetadata(paper);

const bibtex = String.raw`@article{chen2024business,
  title={Business of involution: self-study rooms and work culture in China},
  author={Chen, Changwen and Hong, Renyi},
  journal={Journal of Cultural Economy},
  volume={17},
  number={3},
  pages={396--412},
  year={2024},
  doi={10.1080/17530350.2023.2246988}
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
            <li>Why are so many Chinese university students and young workers willing to pay 20 to 100 RMB a day for commercial self-study rooms when public libraries are free?</li>
            <li>How can the rise of paid self-study rooms help us understand contemporary Chinese &quot;involution&quot; (<em>neijuan</em>) and overwork culture?</li>
            <li>As postgraduate exams, civil service tests, and layoffs intersect, what has &quot;learning&quot; come to mean for young adults today?</li>
          </ul>
          <h3>Fieldwork and Methods</h3>
          <p>Between January and May 2022, we carried out fieldwork in Beijing and Xi&#39;an. We first observed 13 paid self-study rooms near subway stations and universities, mostly small private businesses set inside residential apartments or office buildings. We then conducted sustained participant observation in three popular rooms (two in Xi&#39;an and one in Beijing), spending four full days a week studying alongside ordinary users. We interviewed 21 adult learners aged 18 to 35 preparing for postgraduate entrance exams, civil service exams, or professional certificates (20 of whom graduated from first-tier universities), along with 3 room managers, averaging an hour per interview. We also examined advertisements, customer reviews, and public discussions on Meituan-Dianping, Xiaohongshu, Bilibili, and Zhihu.</p>
          <h3>Involution and the Rise of Paid Self-Study Rooms</h3>
          <p>Since 2020, viral images such as the &quot;Tsinghua Involution King&quot; (a student balancing an open laptop while cycling at night) have turned <em>neijuan</em> (involution) into a widely shared expression for youth exhaustion in China. Tracing the term from Clifford Geertz and Philip Huang&#39;s &quot;growth without development&quot; to today&#39;s crowded credential race (4.57 million postgraduate exam takers and 1.47 million civil service applicants in 2021–2022), we examine how involution departs from older Western ideals of smooth, effortless efficiency. When job opportunities narrow, hard work becomes a matter of enduring prolonged competition just to hold one&#39;s place.</p>
          <p>Paid self-study rooms expanded rapidly after 2019, surpassing 5,000 locations across China by 2021. Our fieldwork highlights three ways these spaces shape contemporary learning and work culture:</p>
          <ol>
            <li>Engineered silence and managed attention: Most users come to escape distractions at home, including comfortable beds, refrigerators, phones, and family interruptions. Rooms enforce strict silence (banning food, conversation, perfume, and sometimes keyboard or mouse clicks), place individual trash cans at every desk to limit walking, and split spaces into bright &quot;sunlight zones,&quot; blackout &quot;immersion zones,&quot; device-free zones, and recite-aloud zones. Like what media scholar Mack Hagood terms &quot;orphic media,&quot; these rooms function as controllable buffers for tuning focus.</li>
            <li>Endurance and discomfort as signs of progress: Studying here differs sharply from effortless &quot;flow.&quot; Wall slogans state that &quot;pain means growth&quot; and &quot;only working desperately makes you excellent.&quot; Interviewees trained their posture into muscle memory (leaving their seat whenever checking social media), scheduled days down to the minute, and completed three-hour mock exams without eating or using the restroom. Enduring discomfort comes to serve as tangible proof of moving forward.</li>
            <li>Private cubicles and silent weeping: Although study rooms discourage socializing, curtained desks took on an unexpected role for laid-off workers and long-term job seekers. Online reviewers and our interviewees, including Qiao, who spent two years studying after resigning without telling his parents, described using private compartments to weep silently out of sight, compose themselves, and return directly to exam prep. Interviewees repeatedly said that without constant learning, their minds would grow obsolete like old machines and leave them discarded by society.</li>
          </ol>
          <h3>Linking Study Rooms to Overwork Culture</h3>
          <p>In Chinese tech companies, mass layoffs have been euphemistically called &quot;graduation&quot; (<em>biye</em>), while coworkers call one another &quot;classmates&quot; (<em>tongxue</em>). Our research shows how school-style discipline carries directly into workplace overwork. By framing painful concentration as athletic self-improvement and private crying as personal release, paid self-study rooms help normalize China&#39;s &quot;996&quot; work culture and sustain attachment to an exhausting credential system even during extended unemployment.</p>
        </>
      }
      chinese={
        <>
          <blockquote>
            <p><strong>导读问题</strong></p>
            <ol>
              <li>如何看待付费自习室的兴起？花钱买自律，到底是智商税还是刚需？</li>
              <li>为什么大家明明有免费的图书馆，还是愿意花钱去付费自习室？</li>
              <li>付费自习室可以如何帮助我们理解当代青年群体中的“内卷”文化与过劳职场？</li>
              <li>在考研、考公和裁员焦虑交织的今天，学习这件事本身究竟发生了怎样的变化？</li>
            </ol>
          </blockquote>
          <h3>从付费自习室看当代中国的内卷与工作文化</h3>
          <p>免费图书馆到处都有，但 2019 年之后，全国还是陆续冒出了超过 5000 家按小时或按月收费（一天 20 到 100 元不等）的付费自习室。年轻人花钱买下的，究竟是什么样的学习体验？</p>
          <p>2022 年 1 月到 5 月，我们在北京和西安做了五个月的田野调查。我们先走访了 13 家藏在写字楼、居民楼和地铁沿线的付费自习室，随后选了 3 家平价热门的门店（西安 2 家、北京 1 家），像普通备考者一样每周泡在里面四天，从早待到晚。我们深度访谈了 21 位 18 到 35 岁的学习者（他们大多来自一本高校，正在备战考研、考公或职业资格证）和 3 位自习室店主，人均访谈一小时左右，也收集了美团点评、小红书、知乎和 B 站上关于自习室和“内卷”的讨论。这篇发表在 <em>Journal of Cultural Economy</em> 的论文，想借付费自习室这个日常空间，观察当代青年身处的内卷文化如何运作。</p>
          <h4>一、把安静和专注做成一门生意</h4>
          <p>很多受访者告诉我们，在家实在学不进去：床太舒服、冰箱就在手边、手机太有诱惑，家人还随时可能进来打断，一天常常拖到半夜才在愧疚感里翻开书。付费自习室瞄准的，就是这种对抗分心的需求。</p>
          <p>为了营造极致的安静，自习室通常严禁饮食、交谈和喷浓香水，有的门店连鼠标和键盘敲击声也禁止。一位经营三家门店的店主向我们解释，他们给每个格子间都配了独立垃圾桶，方便扔东西之外，更主要的考虑是减少大家起身走动造成的干扰；上座率不高时，他还会刻意把靠近卫生间的一排座位空出来留作过道。</p>
          <p>很多自习室还会按感官体验细致分区：采光充足的“阳光区”、拉上遮光帘只留一盏台灯的“沉浸区（小黑屋）”、禁止使用电子产品的区域，以及专门用来背书的区域。借用媒介学者 Mack Hagood 的“奥菲斯媒介”概念来理解，自习室就像一道可以按需调节的感官屏障，帮学习者把光线、声音和外界干扰管理起来。</p>
          <h4>二、内卷语境下的专注与耐力</h4>
          <p>在传统的效率观念里，高效工作意味着更顺畅、更省力，用更少消耗换取更高产出。我们在自习室里看到的却是另一种状态。随着考研、考公人数成倍上涨（比如 2021–2022 年全国考研人数达到 457 万、国考 147 万），理想岗位越来越紧俏，许多年轻人陷入了一种进退两难的境地：不拼命就怕被甩下，拼了命也未必能换来明显更好的出路。</p>
          <p>在这种处境下，学习时的专注越来越像一种靠硬扛练出来的体能耐力。自习室墙上贴着“痛苦意味着成长”“努力只能及格，拼命才能优秀”这类标语。受访者圆圆告诉我们，她想刷手机时一定会起身走到角落，绝不在学习座位上玩手机，借此把“坐下即学习”练成身体的肌肉记忆；备战考研的盖同学经常连续做三小时模拟考，中途无论饿了还是想上厕所都坚持不中断。在这样的日常训练里，学习时的疲惫与煎熬被看作进步的凭据。</p>
          <h4>三、隔间里的沉默与情绪宣泄</h4>
          <p>我们原本以为付费自习室主要服务于备考与求职，但在田野里注意到了它的另一重功能：承接失业与裁员带来的压力和羞耻。</p>
          <p>在大众点评上，一位刚被公司裁掉的中年人给某家带拉帘隔间的自习室打了好评，觉得这里很适合一个人“不被别人发现地默默哭一场”。我们的受访者乔同学辞职备考两年，一直没告诉父母自己已经离职，怕家里觉得他“不干正事”，每天照常按时出门待在自习室里。带帘子的小隔间大幅减少了人与人的交流，却意外提供了一种私密且体面的宣泄出口：人在里面哭完、缓过劲来，擦干眼泪就能接着低头刷题，时间几乎没有浪费。</p>
          <p>当我们问受访者“学习到底意味着什么”时，一个反复出现的回答非常直接：“如果不一直学下去，脑子就会像旧机器一样生锈报废，以后不仅公司不要你，连这个社会都容不下你。”在这样的体验里，学习变成了防止自己被社会淘汰的手段。</p>
          <h4>四、从自习室到“996”：学习与工作文化的贯通</h4>
          <p>前些年，一些互联网公司把裁员说成“毕业”，同事之间互称“同学”，把老板叫作“老师”。我们希望通过这项研究呈现校园式的学习压力与职场过劳文化之间的连续性。</p>
          <p>付费自习室把结构性的就业压力转化为一场考验坐功与耐力的个人比拼，又把焦虑和崩溃收纳进拉起帘子的格子间里独自消化。在很多年轻人走进“996”职场之前，那套让人习惯高强度透支、把吃苦视作进步的身心节奏，已经在自习室的灯光下提前练熟了。即便在漫长的待业与求职期里，这类空间也让人们继续留在这条高压轨道上，很难停下来追问轨道本身的问题。</p>
          <hr />
          <h3>参考文献与原文链接</h3>
          <ul>
            <li>Chen, C., &amp; Hong, R. (2024). Business of involution: self-study rooms and work culture in China. <em>Journal of Cultural Economy</em>, 17(3), 396–412. <a href="https://doi.org/10.1080/17530350.2023.2246988">https://doi.org/10.1080/17530350.2023.2246988</a></li>
          </ul>
        </>
      }
    />
  );
}
