const GROUPS = [
 {id:'core',name:'写译通用',label:'必背',desc:'通用动词、搭配与逻辑表达',color:'blue'},
 {id:'tech',name:'科技与数字化',label:'高收益',desc:'AI、技术创新、产业发展',color:'violet'},
 {id:'society',name:'社会与民生',label:'高收益',desc:'城乡、人口、基建、公共服务',color:'blue'},
 {id:'culture',name:'传统文化',label:'高收益',desc:'传统习俗、文化传播与历史',color:'amber'},
 {id:'education',name:'教育与成长',label:'高收益',desc:'实践、学习与就业能力',color:'green'},
 {id:'values',name:'个人与责任',label:'高收益',desc:'自律、自信、社会责任',color:'rose'},
 {id:'environment',name:'绿色发展',label:'选背',desc:'生态、资源、可持续发展',color:'green'},
 {id:'link',name:'论证衔接',label:'加分',desc:'用词自然，逻辑清晰',color:'violet'},
 {id:'translation',name:'翻译句型',label:'必背',desc:'时间、数据、变化与措施',color:'blue'},
 {id:'writing',name:'作文句型',label:'必背',desc:'观点、原因、例子与结尾',color:'rose'},
 {id:'reading',name:'阅读补给',label:'选背',desc:'识别同义改写与逻辑信号',color:'green'}
];
const raw = `
core|促进……的发展|promote the development of ...|Education promotes the development of society.
core|为……作出贡献；有助于|contribute to ...|Regular exercise contributes to good health.|to 是介词，后接名词或动名词。
core|在……中发挥关键作用|play a key role in ...|Technology plays a key role in economic growth.|in 后接名词或动名词。
core|对……产生深远影响|have a profound impact on ...|Social media has a profound impact on our daily lives.
core|提高效率|improve efficiency|Digital tools can improve work efficiency.
core|满足日益增长的需求|meet the growing demand for ...|More hospitals are needed to meet the growing demand for medical services.
core|为某人提供某物|provide sb. with sth.|Universities provide students with learning opportunities.|也可写 provide sth. for sb.
core|使某人能够做某事|enable sb. to do sth.|The Internet enables people to access information easily.
core|获得……的机会；能够使用……|gain access to ...|More rural residents have gained access to online services.
core|被广泛应用于|be widely used in ...|AI is widely used in education and healthcare.
core|重视……|attach importance to ...|We should attach greater importance to mental health.|to 是介词。
core|提高对……的认识|raise awareness of ...|Schools can raise awareness of environmental issues.
core|采取有效措施|take effective measures|Effective measures should be taken to reduce waste.
core|努力做某事|make efforts to do sth.|We should make efforts to improve our skills.
core|导致……|lead to / result in ...|A lack of exercise may lead to health problems.|to / in 后接名词或动名词。
core|应对挑战|cope with challenges|Young people need skills to cope with future challenges.
core|充分利用……|make full use of ...|Students should make full use of their time.
core|在……之间取得平衡|strike a balance between A and B|We need to strike a balance between work and life.
core|为……奠定坚实基础|lay a solid foundation for ...|A good education lays a solid foundation for future success.
core|为……创造机会|create opportunities for ...|Economic growth creates opportunities for young people.
core|给……带来益处|bring benefits to ...|Technology can bring benefits to both individuals and society.
core|减少对……的依赖|reduce dependence on ...|We should reduce our dependence on disposable products.
core|在……方面取得显著进展|make significant progress in ...|China has made significant progress in space exploration.|progress 不可数。
core|取得显著成就|make remarkable achievements|China has made remarkable achievements in science and technology.
core|致力于……|be committed to doing sth.|Many cities are committed to improving public services.|to 后接动名词。
core|被视为……|be regarded as ...|Education is regarded as the key to personal development.
core|以……为特征|be characterized by ...|The region is characterized by its rich cultural traditions.
core|对……具有重要意义|be of great significance to ...|These measures are of great significance to sustainable development.
core|随着……的快速发展|with the rapid development of ...|With the rapid development of technology, our lives have changed greatly.|with 后接名词；as 后接完整句。
core|得益于……|thanks to ...|Thanks to improved transportation, travel has become more convenient.
tech|科技创新|technological innovation|Technological innovation drives economic growth.
tech|人工智能|artificial intelligence (AI)|Artificial intelligence is transforming many industries.
tech|数字经济|digital economy|The digital economy creates new employment opportunities.
tech|先进技术|advanced technology|Advanced technology helps improve production efficiency.
tech|科学研究|scientific research|Scientific research plays a central role in innovation.
tech|技术突破|technological breakthrough|This technological breakthrough has attracted global attention.
tech|自主研发|independent research and development|The company attaches great importance to independent research and development.|自主研发的设备：independently developed equipment。
tech|自动化生产|automated production|Automated production reduces labor costs.
tech|提高生产力|increase productivity|Digital tools help increase productivity.
tech|推动产业转型|promote industrial transformation|Innovation can promote industrial transformation.
society|基础设施|infrastructure|The government has invested heavily in infrastructure.|通常为不可数名词。
society|交通运输网络|transportation network|The transportation network connects cities and rural areas.
society|城市化|urbanization|Rapid urbanization creates new opportunities and challenges.
society|城乡差距|the gap between urban and rural areas|Improved public services help narrow the gap between urban and rural areas.
society|乡村振兴|rural revitalization|Rural revitalization creates jobs in local communities.
society|公共服务|public services|Bringing better public services to rural areas is a priority.
society|社会保障|social security|A strong social security system improves people's well-being.
society|人口老龄化|population aging|Population aging increases the demand for healthcare.
society|就业机会|employment opportunities|New industries provide more employment opportunities.
society|提高人民生活水平|improve people's living standards|Economic development has helped improve people's living standards.
culture|中国传统文化|traditional Chinese culture|We should gain a deeper understanding of traditional Chinese culture.
culture|文化遗产|cultural heritage|Museums play an important role in preserving cultural heritage.
culture|非物质文化遗产|intangible cultural heritage|Traditional crafts are an important part of intangible cultural heritage.
culture|传统习俗|traditional customs|Many traditional customs are still practiced today.
culture|代代相传|be passed down from generation to generation|These skills have been passed down from generation to generation.
culture|拥有悠久的历史|have a long history|Tea culture has a long history in China.
culture|起源于……|originate from / in ...|The tradition originated in ancient China.|in 常接地点或时期；from 强调来源。
culture|象征；代表|symbolize / represent|The dragon symbolizes strength and good fortune.
culture|增强文化自信|strengthen cultural confidence|Learning about history helps strengthen cultural confidence.
culture|促进文化交流|promote cultural exchanges|International festivals promote cultural exchanges.
education|批判性思维|critical thinking|Critical thinking helps students evaluate information.
education|自主学习|independent learning|Independent learning allows students to take responsibility for their education.
education|终身学习|lifelong learning|Lifelong learning is essential in a changing world.
education|培养实践技能|develop practical skills|Social practice helps students develop practical skills.
education|将理论应用于实践|apply theory to practice|Internships allow students to apply theory to practice.
education|开阔视野|broaden one's horizons|Reading widely can broaden our horizons.
education|职业发展|career development|Communication skills are crucial to career development.
education|适应能力|adaptability|Adaptability enables us to deal with change.
education|数字素养|digital literacy|Digital literacy helps people use online information responsibly.
education|解决实际问题|solve real-world problems|Students should learn to solve real-world problems.
values|自律|self-discipline|Self-discipline helps students develop good habits.
values|责任感|a sense of responsibility|Volunteering can develop a sense of responsibility.
values|毅力；坚持不懈|perseverance|Perseverance is essential to overcoming difficulties.
values|自立；自力更生|self-reliance|Independent learning encourages self-reliance.
values|增强自信|boost one's confidence|Small achievements can boost our confidence.
values|克服困难|overcome difficulties|A positive attitude helps us overcome difficulties.
values|团队合作|teamwork|Teamwork improves communication and problem-solving skills.
values|培养良好的习惯|develop good habits|Setting clear goals helps us develop good habits.
values|主动采取行动|take the initiative|Students should take the initiative to seek opportunities.
values|实现个人价值|realize one's self-worth|Helping others can allow us to realize our self-worth.
environment|环境保护|environmental protection|Environmental protection requires joint efforts.
environment|可持续发展|sustainable development|Clean energy is essential to sustainable development.
environment|可再生能源|renewable energy|Many countries are investing in renewable energy.
environment|碳排放|carbon emissions|Public transportation can help reduce carbon emissions.
environment|节能减排|energy conservation and emission reduction|New technologies contribute to energy conservation and emission reduction.
environment|生态平衡|ecological balance|Protecting forests helps maintain ecological balance.
environment|生物多样性|biodiversity|Protecting natural habitats preserves biodiversity.
environment|自然资源|natural resources|We must make responsible use of natural resources.
environment|低碳生活方式|a low-carbon lifestyle|People are encouraged to adopt a low-carbon lifestyle.
environment|提高环保意识|raise environmental awareness|Community activities can raise environmental awareness.
link|首先；最重要的是|first and foremost|First and foremost, we should develop independent thinking.
link|此外|in addition / moreover|Moreover, practical experience can broaden our horizons.
link|更重要的是|more importantly|More importantly, we should learn from our mistakes.
link|另一方面|on the other hand|On the other hand, overusing technology may cause problems.
link|相比之下|by contrast / in contrast|By contrast, active learning encourages creativity.
link|因此|therefore / as a result|As a result, students can become more confident.
link|具体来说|to be more specific|To be more specific, teamwork helps improve communication.
link|以……为例|take ... as an example|Take university volunteering as an example.
link|在某种程度上|to some extent|Technology can replace routine tasks to some extent.
link|从长远来看|in the long run|In the long run, good habits benefit our health.
translation|近年来，……取得了显著进展。|In recent years, remarkable progress has been made in ...|In recent years, remarkable progress has been made in environmental protection.|现在完成时；progress 不可数。
translation|在过去几十年里，中国在……方面取得了显著成就。|Over the past few decades, China has made remarkable achievements in ...|Over the past few decades, China has made remarkable achievements in science and technology.
translation|随着……的不断发展，……变得越来越重要。|As ... continues to develop, ... is becoming increasingly important.|As technology continues to develop, digital literacy is becoming increasingly important.
translation|……的数量已经从A增长到B。|The number of ... has increased from A to B.|The number of users has increased from 10 million to 20 million.|增长了 20% 用 by 20%；增长到 20% 用 to 20%。
translation|……占总数的30%。|... accounts for 30% of the total.|Renewable energy accounts for 30% of the total.
translation|……可以追溯到数百年前。|... dates back hundreds of years.|This tradition dates back hundreds of years.|接具体时间点用 date back to + 年份/时期。
translation|……不仅提高了效率，还改善了人们的生活质量。|... not only improves efficiency but also enhances people's quality of life.|Modern technology not only improves efficiency but also enhances people's quality of life.
translation|为了促进……的发展，政府采取了一系列措施。|To promote the development of ..., the government has taken a series of measures.|To promote the development of rural areas, the government has taken a series of measures.
translation|截至2025年底，……已经达到……。|By the end of 2025, ... had reached ...|By the end of 2025, the number of users had reached 20 million.|过去时间点前已经完成，用过去完成时；数字为造句示例。
translation|……是世界上最大的……之一。|... is one of the largest ... in the world.|This port is one of the largest ports in the world.|one of + 复数名词。
writing|越来越多的人意识到……的重要性。|A growing number of people have come to realize the importance of ...|A growing number of people have come to realize the importance of lifelong learning.
writing|其主要原因之一是……|One of the main reasons is that ...|One of the main reasons is that practice improves our skills.
writing|……对于个人成长和未来发展至关重要。|... is of vital importance to personal growth and future development.|Self-discipline is of vital importance to personal growth and future development.
writing|通过做……，我们能够……|By doing ..., we are able to ...|By participating in social activities, we are able to develop practical skills.
writing|尽管……带来许多好处，但我们不应忽视其潜在风险。|Although ... brings numerous benefits, we should not overlook its potential risks.|Although AI brings numerous benefits, we should not overlook its potential risks.|Although 和 but 不要连用。
writing|与其过度依赖……，我们更应该……|Rather than relying too heavily on ..., we should ...|Rather than relying too heavily on AI, we should develop independent thinking.
writing|从长远来看，……将使个人和整个社会受益。|In the long run, ... will benefit both individuals and society as a whole.|In the long run, lifelong learning will benefit both individuals and society as a whole.
writing|只有通过……，我们才能……|Only by doing ... can we ...|Only by developing independent thinking can we better cope with future challenges.|Only by ... 置于句首，主句部分倒装。
writing|一个典型的例子就是……|A case in point is ...|A case in point is the use of online courses to develop practical skills.
writing|从我个人的角度来看，……|From my perspective, ...|From my perspective, we should use technology as a tool rather than a substitute for thinking.
reading|表明；显示|indicate / suggest|The findings suggest that sleep affects learning.|阅读中常被改写为 show。
reading|归因于……|attribute A to B|Researchers attribute the improvement to better training.|A is attributed to B = A 被归因于 B。
reading|阻碍；妨碍|hinder / impede|A lack of resources may hinder progress.|近义：prevent / hold back（视语境）。
reading|减轻；缓解|alleviate / ease|Exercise can help alleviate stress.|近义：relieve / reduce。
reading|显著的；相当大的|substantial / considerable|The policy led to a substantial improvement.|注意不等于 negligible。
reading|普遍的；广泛存在的|prevalent / widespread|The practice is prevalent among young adults.
reading|可行的|feasible / practical|The researchers proposed a feasible solution.
reading|易受到……影响的|be vulnerable to ...|Children may be more vulnerable to online risks.|常改写为 be at risk of / be susceptible to。
reading|相反；形成对比|whereas / while|Some prefer online learning, whereas others prefer classrooms.|此处表示对比而非时间。
reading|尽管……|despite / in spite of|Despite the difficulties, the project continued.|后接名词或动名词；although 接句子。
reading|不一定|not necessarily|A higher price does not necessarily mean better quality.|防止把限定语误读成绝对判断。
reading|在很大程度上|to a large extent / largely|Success depends largely on preparation.|关注程度限定，避免选项偷换为 entirely。
`.trim();
const CARDS = raw.split('\n').map((r,i)=>{const [group,zh,en,example,note]=r.split('|');return {id:String(i+1),group,zh,en,example,note:note||''}});
