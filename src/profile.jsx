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
    <TimelineItem date="2024"><strong>{t('National Scholarship', '国家奖学金')}</strong></TimelineItem>
    <TimelineItem date="2025">{t(
      <><strong>Outstanding University Graduate of Anhui Province</strong> and Outstanding Graduate, USTC</>,
      <><strong>安徽省普通高等学校优秀毕业生</strong>、中国科学技术大学校优秀毕业生</>,
    )}</TimelineItem>
    <TimelineItem date={t('2025, 2026', '2025、2026')}>{t(
      <>USTC Graduate Academic Scholarship, <strong>First Prize</strong></>,
      <>中国科学技术大学研究生学业奖学金<strong>一等奖</strong></>,
    )}</TimelineItem>
    <TimelineItem date="2022–2024">{t(
      'Huawei Scholarship (2022 and 2024) and Longfor Scholarship (2023)',
      '华为奖学金（2022、2024 年）、龙湖奖学金（2023 年）',
    )}</TimelineItem>
  </div>;
}

export function Competitions({ t }) {
  return <div className="profile-content">
    <TimelineItem date="2024">
      <a href={crag}>{t(
        <>KDD Cup 2024 CRAG Challenge · <strong>Global Runner-up</strong> (Tasks 2 and 3)</>,
        <>KDD Cup 2024 CRAG 挑战赛 · <strong>全球亚军</strong>（任务 2 和 3）</>,
      )}</a>
    </TimelineItem>
    <TimelineItem date="2024">{t(
      <>Ascend AI Innovation Competition · <strong>National Finals Gold Award</strong></>,
      <>昇腾 AI 创新大赛 · <strong>全国总决赛金奖</strong></>,
    )}</TimelineItem>
    <TimelineItem date="2022–2023">{t(
      <>National Collegiate Computer Systems Capability Competition (Loongson Cup) · <strong>National Finals Merit Award</strong></>,
      <>全国大学生计算机系统能力培养大赛（龙芯杯） · <strong>全国总决赛优胜奖</strong></>,
    )}</TimelineItem>
    <TimelineItem date="2022–2023">{t(
      <>Chinese Mathematics Competitions for College Students · <strong>Second Prize</strong>, Anhui Division</>,
      <>全国大学生数学竞赛安徽赛区 · <strong>二等奖</strong></>,
    )}</TimelineItem>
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
      <strong>{t('LLM Algorithm Intern · Intelligent Energy Forecasting', '大模型算法实习生 · 能源场景智能预测系统')}</strong><br />
      <a href="https://www.huawei.com/">{t('Huawei', '华为')}</a> · {t('2012 Laboratories, Central Research Institute / Application Scenario Innovation Lab', '2012 实验室中央研究院 / 应用场景创新实验室')}<br />
      {t('Hefei, China (remote)', '中国，合肥（线上）')}<br />
      <small>{t(
        'Contributed to an intelligent forecasting system for energy applications, building multivariate models that combine historical time-series data with exogenous variables such as weather and holidays. Studied time-series feature modeling, combinations of forecasts from multiple models, and feedback-based optimization to improve forecast accuracy and stability in real-world operations.',
        '参与面向能源场景的智能预测系统研发，构建融合历史时序数据与天气、节假日等外生变量的多变量预测模型。围绕时间序列特征感知、多模型预测结果融合与预测反馈优化机制开展研究，提高实际业务场景下的预测精度与稳定性。',
      )}</small>
    </TimelineItem>
    <TimelineItem date={t('Oct. 2025 – Jan. 2026', '2025 年 10 月至 2026 年 1 月')}>
      <strong>{t('LLM Algorithm Intern · Deep Research System', '大模型算法实习生 · Deep Research 系统研发')}</strong><br />
      <a href="https://www.iflytek.com/cn/">{t('iFLYTEK', '科大讯飞')}</a> · {t('AI Engineering Institute', '讯飞 AI 工程院')}<br />
      {t('Hefei, China', '中国，合肥')}<br />
      <small>{t(
        'Helped design and build a Deep Research Agent that automates information retrieval and long-form report writing for complex business questions. Its workflow clarifies user intent, searches recursively, manages memory dynamically, and refines reports in multiple passes. The agent collects, filters, and synthesizes web evidence to produce structured business analysis reports.',
        '参与设计并开发 Deep Research Agent 系统，面向复杂商业问题实现自动化信息检索与长文报告生成。系统通过意图澄清、递归搜索、动态记忆管理与迭代报告生成，在网络中自动收集、筛选并整合证据，生成结构化商业分析报告。',
      )}</small>
    </TimelineItem>
    <TimelineItem date={t('Nov. 2024 – Mar. 2025', '2024 年 11 月至 2025 年 3 月')}>
      <strong>{t('RAG Algorithm Intern · Rider Assistant App', 'RAG 算法实习生 · 骑手助手 App 检索增强系统')}</strong><br />
      <a href="https://www.meituan.com/">{t('Meituan', '美团')}</a> · {t('Local Commerce / Fulfillment Platform / AIGC Team', '本地商业 / 履约平台 / AIGC 组')}<br />
      {t('Beijing, China', '中国，北京')}<br />
      <small>{t(
        'Built and optimized the retrieval-augmented generation (RAG) system in the Rider Assistant app. Developed the knowledge base, retrieval pipeline, and answer generation for common rider questions, improving the accuracy and stability of retrieval-augmented answers.',
        '负责骑手助手 App 中 RAG 系统的研发与优化，围绕骑手常见问题构建知识库、检索召回与回答生成链路，提升检索增强问答的准确性与稳定性。',
      )}</small>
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
