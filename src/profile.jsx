import React from 'react';

const ustc = 'https://www.ustc.edu.cn/';
const qiLiu = 'https://staff.ustc.edu.cn/~qiliuql/';
const mingyueCheng = 'https://mingyue-cheng.github.io/';
const crag = 'https://discourse.aicrowd.com/t/meta-crag-challenge-2024-winners-announcement/10786';

export function About({ t }) {
  return <div className="profile-content">
    <p>{t(
      <>I am Shuo Yu, a master’s student in Artificial Intelligence and Data Science at the State Key Laboratory of Cognitive Intelligence, <a href={ustc}>University of Science and Technology of China</a> (USTC). I am advised by Prof. <a href={qiLiu}>Qi Liu</a> and work with Associate Researcher <a href={mingyueCheng}>Mingyue Cheng</a>.</>,
      <>我是于硕，目前在<a href={ustc}>中国科学技术大学</a>认知智能全国重点实验室攻读人工智能与数据科学硕士学位，导师是<a href={qiLiu}>刘淇</a>教授，并与<a href={mingyueCheng}>程明月</a>副研究员合作。</>,
    )}</p>
  </div>;
}

export function Research({ t }) {
  return <div className="profile-content">
    <p>{t('I study large language models and their applications, with a focus on the following areas.', '我研究大语言模型及其应用，主要关注以下方向。')}</p>
    <ul>
      <li>{t(<><strong>LLM memory and personalization.</strong> Building memory mechanisms that help models adapt to users over time.</>, <><strong>大语言模型记忆与个性化。</strong> 研究帮助模型持续适应用户的记忆机制。</>)}</li>
      <li>{t(<><strong>AI agents.</strong> Training multi-turn agents with reinforcement learning and building tool-using workflows.</>, <><strong>AI 智能体。</strong> 用强化学习训练多轮交互智能体，并构建能调用工具的工作流。</>)}</li>
      <li>{t(<><strong>Retrieval-augmented generation.</strong> Improving model responses with retrieved external knowledge.</>, <><strong>检索增强生成。</strong> 通过检索外部知识提升模型的生成能力。</>)}</li>
    </ul>
  </div>;
}

function TimelineItem({ date, children }) {
  return <div className="award-item"><span className="award-year">{date}</span><div className="award-desc">{children}</div></div>;
}

export function Awards({ t }) {
  return <div className="profile-content">
    <TimelineItem date="2025">{t('Outstanding Graduate of Anhui Province', '安徽省优秀毕业生')}</TimelineItem>
    <TimelineItem date="2025">{t('Outstanding Graduate, USTC', '中国科学技术大学优秀毕业生')}</TimelineItem>
    <TimelineItem date="2024"><strong>{t('National Scholarship', '国家奖学金')}</strong></TimelineItem>
    <TimelineItem date="2024"><a href={crag}>{t('Meta KDD Cup CRAG Challenge Silver Medal (Tasks 2 and 3)', 'Meta KDD Cup CRAG 挑战赛银牌（任务 2 和 3）')}</a></TimelineItem>
  </div>;
}

export function Education({ t }) {
  return <div className="profile-content">
    <TimelineItem date={t('Sep. 2025 – present', '2025 年 9 月至今')}>
      <strong>{t('Master’s in Artificial Intelligence and Data Science', '人工智能与数据科学 · 硕士')}</strong><br />
      {t('School of Artificial Intelligence and Data Science', '人工智能与数据科学学院')} · <a href={ustc}>{t('USTC', '中国科学技术大学')}</a><br />
      <small>{t(
        <>Advisor: Prof. <a href={qiLiu}>Qi Liu</a> · Collaborator: Associate Researcher <a href={mingyueCheng}>Mingyue Cheng</a></>,
        <>导师为<a href={qiLiu}>刘淇</a>教授，与<a href={mingyueCheng}>程明月</a>副研究员合作</>,
      )}</small>
    </TimelineItem>
    <TimelineItem date={t('Sep. 2021 – Jun. 2025', '2021 年 9 月至 2025 年 6 月')}>
      <strong>{t('Bachelor’s in Computer Science', '计算机科学与技术 · 学士')}</strong><br />
      <a href="https://cs.ustc.edu.cn/">{t('School of Computer Science and Technology', '计算机科学与技术学院')}</a> · <a href={ustc}>{t('USTC', '中国科学技术大学')}</a>
    </TimelineItem>
  </div>;
}

export function Internships({ t }) {
  return <div className="profile-content">
    <TimelineItem date={t('Mar. 2026 – Jun. 2026', '2026 年 3 月至 6 月')}>
      <strong>{t('LLM Algorithm Intern', '大模型算法实习生')}</strong><br />
      <a href="https://www.huawei.com/">{t('Huawei', '华为')}</a> · {t('2012 Laboratories, Central Research Institute / Application Scenario Innovation Lab', '2012 实验室中央研究院 / 应用场景创新实验室')}<br />
      {t('Hefei, China (remote)', '中国，合肥（线上）')}<br />
      <small>{t(
        'Developed an intelligent forecasting system for energy applications, building multivariate models that combine historical time-series data with external variables such as weather and holidays. Worked on time-series feature modeling, forecast ensembling, and feedback-based optimization to improve forecast accuracy and stability in real-world operations.',
        '参与能源场景智能预测系统研发，构建融合历史时序数据和天气、节假日等外生变量的多变量预测模型。围绕时间序列特征感知、多模型预测结果融合和预测反馈优化开展研究，提升实际业务中的预测精度与稳定性。',
      )}</small>
    </TimelineItem>
    <TimelineItem date={t('Oct. 2025 – Jan. 2026', '2025 年 10 月至 2026 年 1 月')}>
      <strong>{t('LLM Algorithm Intern', '大模型算法实习生')}</strong><br />
      <a href="https://www.iflytek.com/">{t('iFLYTEK', '科大讯飞')}</a> · {t('AI Engineering Institute · Hefei, China', '讯飞 AI 工程院 · 中国，合肥')}
    </TimelineItem>
    <TimelineItem date={t('Nov. 2024 – Mar. 2025', '2024 年 11 月至 2025 年 3 月')}>
      <strong>{t('Algorithm Engineer Intern', '大模型算法实习生')}</strong><br />
      <a href="https://www.meituan.com/">{t('Meituan', '美团')}</a> · {t('AIGC Team, Fulfillment Platform, Local Commerce', '核心本地商业 · 履约平台技术部 · AIGC 与数字化组')}<br />
      <small>{t('Optimized the retrieval-augmented generation system in the Rider Assistant app.', '优化骑手助手 App 的检索增强生成系统。')}</small>
    </TimelineItem>
  </div>;
}

export function Credits({ t }) {
  const reference = <a href="https://melmaphother.github.io/">{t('Daoyu Wang', '王道宇')}</a>;
  const template = <a href="https://github.com/yuhui-zh15/Minimal-Academic-Website">Minimal Academic Website</a>;
  const glass = <a href="https://github.com/leefanv/liqui-design">Liqui Design</a>;

  return <div className="profile-content">
    <p>{t(
      <>Updated December 2026. Homepage layout adapted from {reference}’s academic website. The original site was based on {template}. Glass controls are from {glass}.</>,
      <>更新于 2026 年 12 月。页面版式参考{reference}的学术主页，原版基于 {template}，玻璃质感控件来自 {glass}。</>,
    )}</p>
    <p>{t(<>Thanks to my classmate {reference} for his help and support.</>, <>感谢同学{reference}的帮助和支持。</>)}</p>
  </div>;
}
