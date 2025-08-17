import React from "react";
/// ////////////////////////////////////////////////////////////
/// ////////////////////////////////////////////////////////////
/// ////////////////////// Mandarin ////////////////////////////
/// ////////////////////////////////////////////////////////////
/// ////////////////////////////////////////////////////////////
/* eslint-disable */
// eslint-disable-next-line import/prefer-default-export
export const data = {
    /// ////////////////////////////////////////////////////////////
    /// //////////// Blocks /////////////////////////
    /// ////////////////////////////////////////////////////////////
    "Household Addresses": "家庭住址",
    Relationships: "关系",
    "Additional School Forms": "其他学校表格",
    "Google Apps": "谷歌应用程序",
    "Code of Conduct and Parent Guide": "行为准则和家长指南",
    "Nutrition Services": "营养服务",
    "Science Safety": "科学安全",
    "Medicaid Consent": "医疗补助同意书",
    "Media Consent": "媒体同意书",
    "Military Exclusion": "排除提供学生信息給征兵官员",
    "Race / Ethnicity": "种族/族裔",
    "Health Information": "健康信息",
    Residency: "居住地",
    "Military Connection": "军事关系",
    "Volunteer Selection": "志愿者选择",
    "Communication Preference": "通信偏好",
    "Language Interpreter Choice": "语言口译的选择",
    "School Fees": "学校费用",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Global /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Enter: "输入部分",
    Experimental: "翻译尚在实验阶段",
    NOTE: "注意事项：",
    PageCompletion: "点击确认您已完成审查这些信息",
    /// ////////////////////////////////////////////////////////////
    /// /////////////// Interrupt //////////////////////////////////
    /// ////////////////////////////////////////////////////////////
    Interrupt_header: <h4>EngagED家长门户登录流程（内部/外部）</h4>,
    Interrupt_p0: (
        <h5>
            要登录，您将
            <strong>
                <u>不会</u>
            </strong>
            使用您的个人电子邮件。
        </h5>
    ),
    Interrupt_p1: (
        <>
            要登录，您需要输入一个电子邮件地址，该地址由您的{" "}
            <strong>
                <u>用户名</u>
            </strong>{" "}
            加上{" "}
            <strong>
                <u>@p.dcsdk12.org</u>
            </strong>{" "}
            组成，在接下来的登录屏幕上输入。
            <br />
            例如：如果您的<b>用户名</b>是 <b>jsmith</b>，您将输入{" "}
            <strong>
                <u>jsmith@p.dcsdk12.org</u>
            </strong>
            。
            <br />
            <br />
            您的密码与您访问 Infinite Campus（现有家长）时使用的密码相同，或者您在开放注册账户设置期间创建的密码（外部家长）。
        </>
    ),
    Interrupt_p2: (
        <strong>
            如果您需要用户名或密码方面的帮助，请访问{" "}
            <a href="https://password.dcsdk12.org" target="_blank">
                password.dcsdk12.org
            </a>
            。
        </strong>
    ),
    Interrupt_p3: (
        <>
            <b>如果您在按照以上步骤操作后仍无法访问，请联系我们：</b>
            <br />
            <a
                href="https://www.k12insight.com/Lets-Talk/embed.aspx?L=PRXB26D5K3LT"
                rel="noreferrer"
                style={{ color: "blue" }}
                target="_blank"
            >
                家长技术支持 - 英语
            </a>
            <br />
            <a
                href="https://www.k12insight.com/Lets-Talk/embed.aspx?L=PRXB26D5K3LT@LFLT"
                rel="noreferrer"
                style={{ color: "blue" }}
                target="_blank"
            >
                家长技术支持 - 西班牙语
            </a>
            <br />
            <a
                href="https://www.k12insight.com/Lets-Talk/embed.aspx?L=PRXB26D5K3LT@LRLT"
                rel="noreferrer"
                style={{ color: "blue" }}
                target="_blank"
            >
                家长技术支持 - 中文
            </a>
            <br />
            IT 支持中心：<b>303.387.0001</b>
        </>
    ),
    Interrupt_note:
        "注意：目前为人父母的学区员工应使用隐身或私密浏览窗口和/或不同的浏览器，按照上述说明进行操作。",
    Interrupt_submit: "继续登录",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Household Addresses /////////////////////////
    /// ////////////////////////////////////////////////////////////
    HouseholdAddresses_p1_header: "主要家庭地址 ",
    HouseholdAddress_p1_PrimaryAddressChange: "主要地址变更申请",
    HouseholdAddresses_p2_header: "次要家庭地址。你是否在次要地址收到邮件？",
    HouseholdAddress_p2_SecondaryAddressChange: "次要邮件地址更改请求",
    HouseholdAddresses_p1_s1:
        "如果您的主要家庭地址不再是最新的主要家庭地址 ，请添加一个新的主要家庭地址并提供居住证明文件。你的学校教务员将审查并在Infinite Campus中添加新的地址信息。",
    HouseholdAddresses_p2_s1:
        "如果您在上述地址以外的其他地址收到邮件，请添加/更新辅助邮件地址。您的学校教务员将在Infinite Campus中审核并添加新的地址信息",
    HA_PrimaryAddressChange_PU_edit_header: "添加/更新主要家庭地址",
    HA_SecondaryAddressChange_PU_edit_header: "添加/更新次要邮寄地址",
    HA_i_PoBox: "邮政信箱",
    HA_i_StreetNumber: "门牌号码",
    HA_i_StreetPrefix: "街道方向",
    HA_i_StreetName: "街道名",
    HA_i_StreetSuffix: "街道后缀",
    HA_i_StreetDirection: "街道方向",
    HA_i_Apartment: "公寓号码",
    HA_i_City: "城市",
    HA_i_State: "州",
    HA_i_ZipCode: "邮政编码",
    HA_SecondaryMailingChange_PU_edit_s1: "邮政信箱",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Relationships Page /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Relationships_p1_header: "家庭成员",
    Relationships_p1_NOTE:
        "通过选择接收手机短信，您同意并了解道格拉斯県学区可以通过数位通信（短信）与您联系，包括学校紧急通知。",
    Relationships_p2_header: "Infinite Campus的现有联系人：非家庭成员",
    Relationships_p2_NOTE1:
        "请确保你至少为您的学生列出三个紧急联系人，并且他们必須是当地的联系人，在必要时能够接您的孩子离开学校。",
    Relationships_p2_NOTE2: <>请只更新非本学区学生家长的联系人的信息。</>,
    Relationships_NHC_PU_NOTE1:
        "您的学校注册人员将在稍后时间更新Infinite Campus中的联系信息。任何更新将不会反映在表格中。此时不需要采取进一步行动。",
    Relationships_p3_header: "供注册人员审查的新联系人：非家庭成员联系人",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Additional School Forms /////////////////////////
    /// ////////////////////////////////////////////////////////////
    AdditionalSchoolForms_p1_header: "学校信息",
    AdditionalSchoolForms_p2_header: "其他表格",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Google Apps  /////////////////////////
    /// ////////////////////////////////////////////////////////////
    GoogleApps_p1_header: "谷歌应用程序信息",
    GoogleApps_p1_s1: (
        <p>
            道格拉斯县学区为学生和教职员工提供了使用谷歌教育应用程序的机会{" "}
            <a
                className="anchor"
                href="https://www.google.com/edu/"
                rel="noreferrer"
                target="_blank"
            >
                Google Apps for Education
            </a>
            提供电子邮件、文字处理、电子表格、简报、日历和生产力工具。
        </p>
    ),
    GoogleApps_p1_s2: (
        <p>
            谷歌教育应用程序符合道格拉斯县学区的教学实践，以及道格拉斯县学区教育委员会的最终声明和道格拉斯县学区的教學策略计划。请注意，各个学校的行政人员和/或教育工作者可以决定每个年级的学生使用哪些技术和工具。
        </p>
    ),
    GoogleApps_p1_s3_header: (
        <h6>我如何报告我的学生收到不适当或威胁性的电子邮件的情况？</h6>
    ),
    GoogleApps_p1_s3: (
        <p>
            如果您的学生收到任何您认为需要处理的有问题的通信，请尽快联系您学生的学校，并要求与学校管理人员分享您的担忧。
        </p>
    ),
    GoogleApps_p1_s4_header: <h6>隐私和学生数据安全</h6>,
    GoogleApps_p1_s4: (
        <p>
            谷歌提供了一个完整的资源页面，讨论了您在使用谷歌教育应用程序时可能遇到的许多关于数据安全和学生隐私的问题。
            访问{" "}
            <a
                className="anchor"
                href="http://www.google.com/edu/trust"
                rel="noreferrer"
                target="_blank"
            >
                https://www.google.com/edu/trust
            </a>{" "}
            了解更多有关谷歌安全实践的信息。
        </p>
    ),
    GoogleApps_p1_s5_header: <h6>请注意</h6>,
    GoogleApps_p1_s5: (
        <p>
            作为学区政府提供的服务，我们有义务和权利根据对隐私、安全和/或技术问题的关注，监测和查看任何学生的应用程序使用和账户信息。
        </p>
    ),
    GoogleApps_p1_s6_header: (
        <h6>我如何让我的学生不使用道格拉斯县学区的谷歌账户来进行教育应用？</h6>
    ),
    GoogleApps_p1_s6: (
        <p>
            如果您不希望您的学生拥有道格拉斯县学区的谷歌教育应用程序账户，请联系您学校的注册人员，以获得关闭学生权限的帮助。
        </p>
    ),
    /// ////////////////////////////////////////////////////////////
    /// //////////// Code Of Conduct /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Code_p1_header: "行为准则",
    Code_p1_s1: (
        <p>
            审查学区政策和程序对您和您的孩子都很重要。在本文档中，您将找到必要的信息，以确保为所有学生提供安全和积极的学习环境。请以家庭为单位查看并讨论本手册，使自己熟悉我们学校的政策。
        </p>
    ),
    Code_p1_s2_header: (
        <div>
            <h6>警告：</h6>
        </div>
    ),
    Code_p1_s2: (
        <p>
            《行为准则》电子文件约80页。我们建议您将其保存到电脑桌面以供查看和参考。
        </p>
    ),
    Code_p1_link: (
        <a
            className="anchor-large"
            href="https://www.dcsdk12.org/parents-students/parent-hub"
            rel="noreferrer"
            target="_blank"
        >
            行为准则手册
        </a>
    ),
    /// ///////////////////////////////////////////////////////////////////////
    /// //////////// Parent Guide /////////////////////////////////////////////
    /// ///////////////////////////////////////////////////////////////////////
    Code_p2_header: "道格拉斯县学区家长指南",
    Code_p2_s1: (
        <p>
            请收藏或下载这本有用的指南，以获取有关地区工作人员、各种地区流程、联系信息、全区范围的项目等信息！虽然大多数问题可以由您的学校回答，但这份易于搜索的文档将帮助您从我们的网站中查找信息和链接。
        </p>
    ),
    Code_p2_s2_header: (
        <div>
            <h6>警告：</h6>
        </div>
    ),
    Code_p2_s2: (
        <p>
            家长指南大约有30页。我们建议您将其保存到桌面上，并在计算机上查看，而不是打印出来。
        </p>
    ),
    Code_p2_link: (
        <a
            className="anchor-large"
            href="https://www.dcsdk12.org/parents-students/parent-hub"
            rel="noreferrer"
            target="_blank"
        >
            家长指南
        </a>
    ),
    /// ////////////////////////////////////////////////////////////
    /// //////////// Nutrition Services /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Nutrition_p1_header: "儿童营养服务计划",
    Nutrition_p2_header: "2025-2026学年的重要资讯",
    Nutrition_p3_header: "适用于有饮食限制的学生",
    Nutrition_p1_s1: (
        <p>
            道格拉斯县学区营养服务部致力于为您的孩子提供最高质量的膳食。我们还努力创造一个环境，让您的孩子能够学会做出健康的决定，从而形成一种健康的生活方式。
        </p>
    ),
    Nutrition_p1_s2: (
        <p>
            我们每天为学生和教职员工提供大约47,000份餐食。我们参加国家学校午餐计划和/或国家学校早餐计划（在特定地点）。
        </p>
    ),
    Nutrition_p1_s3: (
        <p>
            根据科罗拉多州教育部的规定，必须向道格拉斯县学区的学生家庭提供一封
            <a
                className="anchor"
                href="https://drive.google.com/drive/folders/12FNEoOaFQcr088eZn0KudmX_oeBSAN8U"
                target="_blank"
            >
                信息信件
            </a>
            。
        </p>
    ),
    Nutrition_p1_s4: (
        <p>
            请访问{" "}
            <a
                className="anchor"
                href="https://www.myschoolapps.com"
                target="_blank"
                rel="noreferrer"
            >
                我们的在线申请网站
            </a>{" "}
            申请膳食福利。
        </p>
    ),
    Nutrition_p1_s5: (
        <p>
            在您收到当前学年通过电子邮件或美国邮政的批准信之前，请不要假设您的孩子已获得餐食福利的批准。如果您的孩子就读于特许学校，请将批准信发送到该校以免除费用。
        </p>
    ),
    Nutrition_p1_s6: (
        <p>
            有关更多信息，包括免费和减价餐申请：地区负余额政策：以及常见问题解答，请访问{" "}
            <a
                className="anchor"
                href="https://sites.google.com/dcsdk12.org/dcsd-nutrition-services/home"
                target="_blank"
                rel="noreferrer"
            >
                Douglas County Nutrition Services
            </a>
            。
        </p>
    ),
    Nutrition_p1_s7: <p>本机构是一个平等机会提供者。</p>,
    Nutrition_p2_s0: (
        <div>
            <strong>
                所有学生的免费餐食：健康学校餐食计划为科罗拉多州公立学区提供资金，在2025-2026学年为所有学生提供免费、营养丰富的餐食。
            </strong>
        </div>
    ),
    Nutrition_p2_s1: (
        <p>
            <strong>为什么现在餐食是免费的？</strong>{" "}
            健康学校餐食计划为在国家学校午餐计划和/或学校早餐计划（如适用）下运作的科罗拉多州公立学区提供资金，为所有学生提供免费、营养丰富的餐食。这得益于科罗拉多州选民的支持。
        </p>
    ),
    Nutrition_p2_s2: (
        <>
            <p>
                <strong>我需要填写免费和减价餐申请吗？</strong>{" "}
                是的！虽然现在所有餐食都被视为免费的，但我们仍然强烈建议您填写免费和减价餐申请。申请的好处包括：
            </p>
            <ul>
                <li>为您的学校提供更多资金</li>
                <li>学校费用、体育、交通和实地考察</li>
                <li>高级课程考试和/或书本费用</li>
                <li>SAT考试和/或书本费用</li>
                <li>S-EBT</li>
                <li>更多夏季供餐地点，*如果获批</li>
            </ul>
        </>
    ),
    Nutrition_p2_s3: (
        <p>
            <strong>什么是“免费餐”？</strong>{" "}
            学生必须选择符合报销餐标准的餐食。他们必须有至少1/2杯的水果和/或蔬菜份量才能满足该要求。**
            不完整的餐食将按零售价格收费，并需要学生账户中有资金。家庭可以通过以下方式为学生的午餐账户充值{" "}
            <a
                className="anchor"
                href="https://www.myschoolbucks.com"
                target="_blank"
            >
                Myschoolbucks
            </a>
            .
        </p>
    ),
    Nutrition_p2_s4: (
        <>
            <p>
                <strong>
                    <span className="highlighted">重要提示</span>:
                </strong>{" "}
                如上所述，道格拉斯县学区的学生餐食目前通过“全民健康膳食”计划免费提供。虽然免费餐食将持续到
                2025 年 12 月，但如果 2025 年 11
                月计划的两项投票倡议结果不利，许多 DCSD 学校的该计划可能会在
                2026 年 1 月起取消。
            </p>
            <p>
                即使您不确定您的家庭是否符合资格，我们仍强烈建议您通过国家学校午餐计划完成免费/减价午餐的申请。如果您的家庭通过国家计划获得了免费/减价午餐的批准，即使州计划停止，您也不会面临失去免费午餐的风险。{" "}
                <a
                    href="https://www.myschoolapps.com/Application"
                    target="_blank"
                >
                    点击此处完成免费/减价午餐申请。
                </a>
            </p>
        </>
    ),
    Nutrition_p3_s1: (
        <p>
            <strong>营养服务为有证明的饮食限制的学生提供特殊饮食餐食。</strong>
            <br /> 要开始接受这些餐食，一份{" "}
            <a
                className="anchor"
                href="https://drive.google.com/file/d/1x1aafHs2uo2HJljD7dBA3kDMW4Ra26IR/view"
                target="_blank"
            >
                膳食修改医疗证明表
            </a>{" "}
            必须由医生填写并发送至营养服务。 此外，必须通过电子邮件 (
            <a href="mailto:tgonzales@dcsdk12.org">tgonzales@dcsdk12.org</a>)
            与区域营养师 Tara Gonzales, MDA, RDN, SNS 安排会面。
            在提供特殊饮食餐食之前，需要同时提供完整的表格和进行会面。
            要获取更多信息，请访问营养服务网站的{" "}
            <a
                className="anchor"
                href="https://sites.google.com/dcsdk12.org/dcsd-nutrition-services/about/special-diets"
                target="_blank"
            >
                特殊饮食
            </a>{" "}
            部分。
        </p>
    ),
    /// ////////////////////////////////////////////////////////////
    /// //////////// Science Safety /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Science_p1_header: "科学学习安全",
    Science_p1_s1: (
        <p>
            在指导教师、家长和学生的合作下，安全指导计划可以消除、预防和纠正可能出现的危险。除非本合同由学生阅读并由家长/监护人阅读/签字，并在学区存档，否则不允许学生进行实验室活动。学生安全合同的全部内容可在以下网站找到。
        </p>
    ),
    Science_p1_s2: (
        <a
            className="anchor-large"
            href="https://drive.google.com/open?id=1-oQYKw7GaC2m7WYQM7VEqv7tWduxUdlz"
            rel="noreferrer"
            target="_blank"
        >
            初中和高中学生科学学习安全合同
        </a>
    ),
    /// ////////////////////////////////////////////////////////////
    /// //////////// Medicaid Consent /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Medicaid_p1_header: "医疗补助同意书",
    Medicaid_p2_header: "授权书",
    Medicaid_p3_header: "健康保险支持",
    Medicaid_p1_s1_link: (
        <a
            className="anchor-large"
            href="https://drive.google.com/file/d/1gGZWdgM6i2D3i_z4aXY3aM-0fJRtNgIw/view?usp=sharing"
            rel="noreferrer"
            target="_blank"
        >
            医疗补助同意书 家长/监护人信函
        </a>
    ),
    Medicaid_p1_s1_header: (
        <div>
            <h6>要求</h6>
        </div>
    ),
    Medicaid_p1_s1: (
        <p>
            道格拉斯县学区参加了科罗拉多州学校健康服务（SHS）计划，也被称为学校医疗补助报销计划。科罗拉多州学校健康服务计划允许科罗拉多学区获得由学校工作人员提供的医疗补助服务的财务报销。科罗拉多州学校健康服务计划对学生在校外可能获得的个人医疗补助健康福利没有影响。从可报销服务中获得的所有资金使道格拉斯县学区能够继续向所有学区学生提供与健康有关的服务。
        </p>
    ),
    Medicaid_p1_s2: (
        <p>
            道格拉斯县学区要求您同意在提交服务以报销与健康相关的服务和/或IEP服务费用的同时也分享有关您的孩子相关信息。这些资料将包括个人的基本資料，以及关于子女残疾或怀疑残疾原因、特殊教育需要或其他与残疾有关的调整以及确定所需评估和/或服务的文件。
        </p>
    ),
    Medicaid_p1_s3: (
        <p>
            <strong>请注意：</strong>
            通过提供同意许可，你并不是在申请国家资助的医疗补助健康福利。
        </p>
    ),
    Medicaid_p1_s4_header: <h6>权利</h6>,
    Medicaid_p1_s5: (
        <ul className="form-content-list">
            <li>
                本学区不会要求您注册Medicaid，以便使您的孩子获得特殊教育服务或其他与残疾相关的服务。
            </li>
            <li>
                本学区不会要求您就科罗拉多州学校健康服务计划所提供的服务提出索赔而招致自付费用。
            </li>
            <li>
                本学区将不会使用医疗补助金，如果使用医疗补助金会导致以下情况：(1)
                减少可用的终身保险或任何其他保险福利；(2)
                导致您的家庭需承担任何费用；(3)
                增加保费或导致福利或保险的中断；或 (4)
                根据与健康有关的总支出，您的孩子有可能失去获得家庭和社区豁免的资格。
            </li>
            <li>
                你不需要提供你的同意許可，您的拒绝不会妨碍您的孩子接受特殊教育服务或其他与残疾有关的服务，费用将由学区承担。你有权每年得到关于你的特殊教育权利的通知。
            </li>
        </ul>
    ),
    Medicaid_p1_s6_header: <h6>撤消同意</h6>,
    Medicaid_p1_s6: (
        <p>
            同意的授予是自愿的，可以随时撤回。但是，如果您撤销同意，则此类撤销不具有追溯效力（也就是说，它不能否定在同意之后和撤销同意之前发生的行为）。
        </p>
    ),
    "Medicaid_p2_s2.1": (
        <p>
            此前，该学生的同意书已被批准。如果在阅读了所附的家长信和年度通知后，您想撤销同意，请联系{" "}
            <a
                className="anchor-large"
                href="mailto:medicaid@dcsdk12.org?subject=Express%20Checkin%20-%20Revoke%20Medicaid%20Consent"
            >
                medicaid@dcsdk12.org
            </a>
            。
        </p>
    ),
    "Medicaid_p2_s2.2_header": (
        <h6>
            我授权本学区分享必要的信息，以提交为我的孩子提供的服务医疗补助报销申请。
        </h6>
    ),
    "Medicaid_p2_s2.2": (
        <p>
            我特此授权本学区分享上述儿童教育记录中的必要信息，以便为我已同意的任何健康相关评估/评价申请医疗补助报销。本人理解并同意，学区可以利用上述儿童的公共福利或保险来支付根据《联邦法规》第
            34 篇第 300 或第 104
            部分提供的任何与健康有关的服务，这些服务列在我已签署的或我已给予明确书面许可的任何
            IEP/IFSP、健康护理计划、504
            条款计划、服务计划、行为干预计划或类似计划文件中。我理解，除非我以书面形式撤销我的同意，否则本同意书将永久有效。
        </p>
    ),
    Medicaid_p3_s1: (
        <p>
            如果您的家人中有人最近因失去收入而经历了重大的生活变化，或出现了健康危机，您可能有资格获得健康第一或CHP+福利。欲了解更多信息，请访问科罗拉多州健康第一网站或致电1-800-221-3943{" "}
            <a
                href="https://www.healthfirstcolorado.com/"
                rel="noreferrer"
                target="_blank"
            >
                Health First Colorado website
            </a>{" "}
        </p>
    ),
    Medicaid_NOTE: (
        <>
            注意事项：注意事项：点击这个链接，查看更详细的年度通知书{" "}
            <a
                className="anchor-large"
                href="https://drive.google.com/file/d/1TCNoiYmXNf0af093XHsMNRcRvTCo680M/view"
                rel="noreferrer"
                target="_blank"
            >
                年度通知
            </a>
        </>
    ),
    /// ////////////////////////////////////////////////////////////
    /// //////////// Media Consent /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Media_p1_header: "媒体同意书",
    Media_p1_s1_NoRecord: (
        <p>
            道格拉斯县学区致力于我们学生的安全，以及尊重他们家庭的隐私。我们也知道庆祝学生成就的重要性，并为他们提供吸引人的学习机会，这往往意味着与我们教室墙外的世界联系。
        </p>
    ),
    Media_p1_s1_YesRecordHeader: (
        <div>
            <strong>我们的记录显示，您以前曾作出过媒体同意的选择。</strong>
        </div>
    ),
    Media_p1_s1_YesRecord: (
        <p>如果方框未被勾选，则意味着您允许学区为您的学生发布该信息。</p>
    ),
    Media_p1_s2_NoRecord: (
        <p>
            根据道格拉斯县学区教育委员会政策JRA/JRC和《家庭教育权利和隐私法》（FERPA），如果主要目的是让道格拉斯县学区学校和/或本学区将此类信息纳入某些学校出版物，如年鉴、通讯、网站、社交媒体、戏单、球队名册或荣誉榜，那么道格拉斯县学区学校和本学区可以在未经家长/监护人书面同意的情况下披露一般认为无害或侵犯隐私的信息。
        </p>
    ),
    Media_p1_s3_NoRecord: (
        <p>
            此外，除非下文另有说明，学生可以在网上发布数位訊息和/或社交媒体，作为他们课程的一部分；参与我们学校、学区或新闻媒体的采访、摄影、录音或录像。
        </p>
    ),
    Media_p1_BlackoutHeader: (
        <strong>请查看您的选举并选择以下媒体同意选项：</strong>
    ),
    Media_p1_BlackoutMB: "媒体封鎖管制",
    Media_p1_BlackoutIM: "教学媒体",
    Media_p1_BlackoutMC: "媒体报道",
    Media_p1_BlackoutMB_s1:
        "不要发布有关我的学生的信息,包括基本信息（学生姓名、学校、年级和成就）。",
    Media_p1_BlackoutIM_s1:
        "不允许我的学生在网上发布数位訊息和/或社交媒体作为他们课程的一部分。",
    Media_p1_BlackoutMC_s1:
        "不允许我的学生被学校工作人员、学区或新闻媒体采访、拍照或录音，以报道学校的活动或成就。",
    Media_p1_s4_header: <strong>请注意：</strong>,
    Media_p1_s4: (
        <p>
            在学校集会或其他大型学校集会、体育赛事、校外实地考察或课外活动中，不存在对隐私的期望。在公共场所，隐私不能得到保证。
        </p>
    ),
    Media_p1_s5: (
        <p>
            学区的政策是，除非家长和/或监护人书面同意他们希望被纳入学校或PTO/PTA目录，否则不得发布学生或其家人的联系信息（包括电子邮件地址和电话号码）。
        </p>
    ),
    /// ////////////////////////////////////////////////////////////
    /// //////////// Military Exclusion /////////////////////////
    /// ////////////////////////////////////////////////////////////
    MilitaryEx_p1_header: "排除提供学生信息給招募官员",
    MilitaryEx_p1_s1: (
        <h6>
            联邦和科罗拉多州立法以及科罗拉多州教育委员会的政策授权向美国武装部队招募官员发放科罗拉多州学生的姓名和地址。
        </h6>
    ),
    MilitaryEx_p1_s2: (
        <h6>
            军队招募官员要求提供这些信息，以便通知学生有关奖学金、学费援助和其他通过军队提供的教育和职业培训。中学生的姓名、地址和家庭电话号码应在申请后90天内向美国武装部队任何部门的征兵官员公布，除非家长或学生以书面形式提出要求不公布这些信息。
        </h6>
    ),
    MilitaryEx_p1_s3: <h6 className="anchor-large">请选择以下选项之一：</h6>,
    MilitaryEx_p1_s4: "学校可以将我的学生的联系信息提供给征兵官员。",
    MilitaryEx_p1_s5:
        "我要求不将我学生的姓名、地址、家庭电话和道格拉斯县学区的电子邮件地址透露给任何军队招募官员。",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Race / Ethnicity //////////////////////////////
    /// ////////////////////////////////////////////////////////////
    Race_p1_header: "请提供以下所有问题的答案",
    Race_p1_s1: "A. 该学生是西班牙裔或拉丁裔吗？",
    Race_p1_s4:
        "上述的问题是关于族裔的，而不是种族。无论你在上述A部分选择了什么，请在B部分提供答案，在下面的一个或多个方框内打上标记，以表明您认为您的学生的种族是什么。",
    Race_p1_s5: "B. 以下哪项可以描述学生的种族（您可以选择多项）",
    Race_p1_s6:
        "美国印第安人或阿拉斯加原住民-- 起源于北美洲和南美洲（包括中美洲）任何一个原始民族，并保持部落关系或社区归属的人。",
    Race_p1_s7:
        "亚洲人--原籍为远东、东南亚或印度次大陆的任何民族的人，包括柬埔寨、中国、印度、日本、韩国、马来西亚、巴基斯坦、菲律宾群岛、泰国和越南。",
    Race_p1_s8: "黑人或非裔美国人--起源于非洲任何一个黑人种族群体的人。",
    Race_p1_s9:
        "夏威夷原住民或其他太平洋岛民--具有夏威夷、关岛、萨摩亚或其他太平洋岛屿的任何原住民血统的人。",
    Race_p1_s10: "白人--起源于欧洲、中东或北非任何一个原始民族的人。",
    Race_p1_s11: "(可选）宁愿不为学生识别任何出身或种族",
    Race_p1_s12: "倾向于不识别",
    Race_p2_header: "注意事项：",
    Race_p2_s1:
        "民族代码由联邦政府确定，而不是由本学区确定。联邦法律规定，如果家长/监护人选择不提供此类信息，学区必须代表学生提供答案。如果您对种族/民族有任何疑问，请联系您学生所在学校的注册官。",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Health Information  //////////////////////////////
    /// ////////////////////////////////////////////////////////////
    Health_p1_header: "学生用药指南",
    Health_p2_header: "初中和高中学生",
    Health_p3_header: "审查/现状 现有的健康状况",
    Health_p4_header: "过敏-危及生命",
    Health_p5_header: "其他过敏症",
    Health_p6_header: "听力/视力",
    Health_p7_header: "重大医疗事件 - 过去12个月",
    Health_p8_header: "其他健康状况",
    Health_p1_s1:
        "如果您的学生需要在学校服用药物，必须向学校提交每一种药物的用药许可表。如果您的学生是初中生，并将自行携带处方药，则必须向学校提交每种药物的允许携带表。高中生可以自行携带并自行管理药物，这些药物应放在有药店标签的容器中。如果您的学生参加课前或课后活动、俱乐部、体育活动等，他/她将不能进入存放药品的保健室。请考虑向负责该活动的赞助人/教练提供任何需要的药物。此外，也请通知您学生的校医，以便他/她能为赞助人/教练（如果他们是学区雇员）提供适当的药物治疗培训。",
    Health_p2_s1:
        "请提供学生的所有相关医疗信息，因为这些信息将被学校和学区工作人员用来支持学生参加今年的活动、运动和实地考察。感谢您的合作，并准确报告学生的病史。",
    Health_p3_s1:
        "请查看您学生的活跃健康状况，并在健康状况不再适用时提供状态更新。某些健康状况可能不允许进行状态审核或更新。",
    Health_p3_s2: "已经解决的健康状况将不会被显示。",

    /// ////////////////////////////////////////////////////////////
    /// //////////// Residency /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Residency_p1_header: "麦金尼-文托无家可归学生援助法",
    Residency_p1_s1:
        "根据你提供的住房和居住信息，你可能有权获得2001年《麦金尼-文托无家可归学生援助法》规定的某些教育权利和援助。",
    Residency_p1_s2:
        "《麦金尼-文托无家可归学生援助法》适用于生活在以下条件下的学生：",
    Residency_p1_s3: "由于找不到或负担不起住房，与朋友或亲戚住在一起",
    Residency_p1_s4: "因驱逐、丧失抵押品赎回权或其他住房损失而加倍或不受保护",
    Residency_p1_s5: "在紧急庇护所",
    Residency_p1_s6: "在过渡性住房计划中",
    Residency_p1_s7: "在汽车旅馆，因为没有其他住宿条件",
    Residency_p1_s8: "在不合格的住房中",
    Residency_p1_s9: "在废弃建筑物、公共场所、露营地、房车或汽车",
    Residency_p1_s10: "由于缺乏固定、正常或适当的夜间住所",
    Residency_p1_s11:
        "学生是无人陪伴的青年，生活在父母或监护人的实际监护之外。",
    Residency_p1_s12: "本计划支持学龄儿童，并可能为必要的入学文件提供例外。",
    Residency_p1_s13:
        '如果您在 "学生居住情况调查表 "B部分中勾选了任何选项，DCSD的麦金尼-凡托联络员将通过学校为您存档的电话号码与您联系。',
    Residency_p1_s14:
        "如果您有疑问，请致电本区的McKinney-Vento联络员，电话是303-387-0142。",
    Residency_p2_header: "学生居住地",
    Residency_p2_s1: "您的学生目前住在哪里？请选择一个选项。",
    Residency_p2_s2:
        "A - 与父母、继父母或法定监护人一起住在家里，他们自己租房或拥有自己的住房。",
    Residency_p2_s3:
        "B - 与父母、继父母或法定监护人生活在一起，他们与他人长期、永久、适当或自愿地分享住房。",
    Residency_p2_s4:
        "C - 与父母、继父母或法定监护人生活在一起，由于住房损失或经济困难而暂时与他人合住。",
    Residency_p2_s5: "D - 生活在紧急避难所或过渡性住房计划中",
    Residency_p2_s6: "E - 住在汽车旅馆/酒店里",
    Residency_p2_s7: "F - 住在汽车、露营地，或无房可住。",
    Residency_p2_s8: "G - 学生因其他原因不与父母或法定监护人同住。",
    Residency_SR_PU_header: "确认学生居住地",
    Residency_SR_PU_s1: "给家长/监护人的通知",
    Residency_SR_PU_s2:
        '如果您所选择的居住状态不是 "A "或 "B "选项，可能使该学生有资格获得额外服务。',
    Residency_SR_PU_s3:
        "无家可归者教育协调员将与您联系。请先验证选择，然后再继续。",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Military Connection /////////////////////////
    /// ////////////////////////////////////////////////////////////
    MilitaryCon_p1_header: "与军事有关的学生",
    MilitaryCon_p1_s1:
        "学生的父母或监护人是否是美国武装部队的现役军人和/或全职国民警卫队的成员？",
    MilitaryCon_p1_s2:
        "如果父母或监护人后来成为美国武装部队的现役成员和/或成为全职国民警卫队，你可以改变你的选择。如有任何改变，请与学校的教务处联系。",
    MilitaryCon_p2_header: "军事联系的细节",
    MilitaryCon_p2_s1: '如果您的回答是 "是"，请填写以下细节。',
    MilitaryCon_p2_i_StartDate: "开始日期",
    MilitaryCon_p2_i_EndDate: "结束日期",
    MilitaryCon_p2_i_Status: "军事状况",
    MilitaryCon_p2_i_Branch: "军事部门",
    MilitaryCon_p2_dd_Status: "-状态-",
    // MilitaryCon_p2_dd_ActiveDeployed: "Active Duty, Deployed",
    // MilitaryCon_p2_dd_ActiveNotDeployed: "Active Duty, Not Deployed",
    // MilitaryCon_p2_dd_Discharged: "Discharged",
    // MilitaryCon_p2_dd_Inactive: "Inactive",
    // MilitaryCon_p2_dd_Injured: "Injured",
    // MilitaryCon_p2_dd_Killed: "Killed In Action",
    // MilitaryCon_p2_dd_Retired: "Retired",
    // MilitaryCon_p2_dd_StudentMilitary: "Student Military Identifier Only",
    // MilitaryCon_p2_dd_Transitioning: "Transitioning Out of Active Duty",
    // "Active Duty, Deployed": "Active Duty, Deployed",
    // "Active Duty, Not Deployed": "Active Duty, Not Deployed",
    // "Discharged": "Discharged",
    // "Inactive": "Inactive",
    // "Injured": "Injured",
    // "Killed In Action": "Killed In Action",
    // "Retired": "Retired",
    // "Student Military Identifier Only": "Student Military Identifier Only",
    // "Transitioning Out of Active Duty": "Transitioning Out of Active Duty",

    MilitaryCon_p2_dd_Branch: "- 部门-",
    MilitaryCon_p2_dd_AirForce: "空军",
    MilitaryCon_p2_dd_AirForceReserve: "空军预备役",
    MilitaryCon_p2_dd_AirNationalGuard: "空军国民警卫队",
    MilitaryCon_p2_dd_Army: "陆军",
    MilitaryCon_p2_dd_ArmyReserve: "陆军预备役",
    MilitaryCon_p2_dd_ArmyNationalGuard: "陆军国民警卫队",
    MilitaryCon_p2_dd_CoastGuard: "海岸警卫队",
    MilitaryCon_p2_dd_CoastGuardReserve: "海岸警卫队预备队",
    MilitaryCon_p2_dd_MarineCorps: "海军陆战队",
    MilitaryCon_p2_dd_MarineCorpsReserve: "海军陆战队预备队",
    MilitaryCon_p2_dd_Navy: "海军",
    MilitaryCon_p2_dd_NavyReserve: "海军预备役",

    /// ////////////////////////////////////////////////////////////
    /// //////////// Volunteer Selection /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Volunteer_p1_header: "志愿人员协议",
    Volunteer_p1_s1:
        "家长志愿者：家长或监护人的志愿者，主要在上学期间代表学校或在其他学区的设施中履行职责。",
    Volunteer_p1_Yes: "是--我愿意做志愿者（请阅读并填写以下所有信息）。",
    Volunteer_p1_No: "否--我现在不能做志愿者。",
    Volunteer_p1_s2: "通过填写下面的信息，您同意以下内容：",
    Volunteer_p1_s3_header: "为学生保密",
    Volunteer_p1_s3:
        "作为在道格拉斯县学区协助工作的家长志愿者，您已被校长或校长指定的人授权作为学校官员，服从学校行政人员和教师的指挥和控制。您理解并同意，如果您未能对所有学校和学生的信息以及您所接触到的任何教育记录进行保密，可能会使你丧失继续担任学区社区志愿者的资格。",
    Volunteer_p1_s4_header: "背景调查同意书",
    Volunteer_p1_s4:
        "本学区可能对在学区內任何活动和/或设施提供服务的志愿者进行背景调查。通过提供以下要求的信息，您同意本学区进行背景调查，并理解本学区保留拒绝任何人的志愿服务的权利。",
    Volunteer_p1_s5:
        "由于您已经以电子方式完成了本志愿者协议部分，您不需要再打印、填写和提交一份硬拷贝给本学区。",
    Volunteer_p1_s6:
        "如果您家里的另一位成员也想在学校做义工，请让他们下载、打印和填写《家长义工协议书》并交回学校。",

    Volunteer_p2_header: "志愿人员机会",
    Volunteer_p2_s1: (
        <p>
            如果您将参加过夜旅行，申请成为志愿者教练，或管理课后补习班，请填写一份社区志愿者申请表，并提供您的驾驶执照复印件，然后交回学校。{" "}
            <strong>
                <a
                    className="anchor"
                    href="https://cdn5-ss14.sharpschool.com/UserFiles/Servers/Server_220400/File/About/Our%20District/Departments/Communications/Volunteer/1617CommVolAppl.pdf"
                    rel="noreferrer"
                    target="_blank"
                >
                    社区志愿者申请
                </a>{" "}
            </strong>
        </p>
    ),

    Volunteer_p2_s2:
        '这些表格也可在 "快速报到"（Express Check-In）中的 "附加表格 "页面和/或学区网站（dcsdk12.org）的志愿者页面上找到。',
    Volunteer_p2_s3: "父母/监护人/继父母。",
    Volunteer_p2_s4: "请说明您對哪些志愿者机会有兴趣？",
    Volunteer_p2_s5: "毕业舞会",
    Volunteer_p2_s6:
        "课堂志愿者，根据需要（分享你的专长/知识；进行课堂访谈等）。",
    Volunteer_p2_s7: "校友会活动 - 在校友会活动期间帮助举办各种活动",
    Volunteer_p2_s8:
        "主办公室和咨询办公室--根据需要提供帮助--接听电话、执行一般任务、归档",
    Volunteer_p2_s9: "视力/听力检查",
    Volunteer_p2_s10: "礼品卡捐赠（员工感谢，特别表彰）。",
    Volunteer_p2_s11: "通过捐赠增加俱乐部会员资格",
    Volunteer_p2_s12: "食物捐赠（会议餐，节日饼干交换）。",
    Volunteer_p2_s13: "愿望周的志愿者和所需的捐赠",

    /// ////////////////////////////////////////////////////////////
    /// //////////// Communication Preference //////////////////////
    /// ////////////////////////////////////////////////////////////
    Communication_p1_header: "通信偏好选择",
    Communication_p1_s1:
        "我承认并理解道格拉斯县学区尽可能以电子格式向家长/监护人提供通信。",
    Communication_p1_s2:
        "我了解，在我的无限校园家长门户偏好范围内，我可能会选择纸质通信，但是，一些通信，如电子新闻稿和学校紧急通信，是没有纸质/纸质格式。",
    Communication_p1_s3: "通信偏好选择",
    Communication_p1_s4: "我更喜欢从学区收到的纸质通信",

    /// ////////////////////////////////////////////////////////////
    /// //////////// Language Interpreter Choice ///////////////////
    /// ////////////////////////////////////////////////////////////
    Language_p1_header: "語言口譯員",
    Language_p1_s1:
        "作为家长/监护人，您是否需要我們为该学生的学校会议和活动提供口译或文件翻译服務？这包括学校/学区主办的活动、家长-教师会议、正式计划会议（IEP、504、ALP、READ、ELLP）、学校注册和学校入学。",
    Language_p1_s2: "是 - 我需要口頭翻译人員和/或文件翻译服務。",
    Language_p1_s3: "否--我不需要语言翻译和/或文件翻译服務。",
    Language_p2_header: "语言选項",
    Language_p2_s1: "请在下面选择您偏好的语言：",
    Language_p2_s2: "语言",
    Language_label: "首选语言（英语除外）",
    Language_select_label: "首选语言",
    Language_popular: "常用语言",
    Language_other: "其他语言",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Popups /////////////////////////
    /// ////////////////////////////////////////////////////////////
    HA_PrimaryAddressChange_PU_edit_i_s1:
        "检查此新的主要家庭地址是否也是您的邮寄地址",
    HA_PrimaryAddressChange_PU_edit_i_s2:
        "请上传居住证明（最大文件大小为10MB）。",
    HA_PrimaryAddressChange_PU_edit_i_s3: "以下是有效的居住证明文件：",
    HA_PrimaryAddressChange_PU_edit_i_s4:
        "保修契约、信托契约、租约、公证信、县资产评估清单",
    HA_PrimaryAddressChange_PU_edit_i_s5: "当前文件",
    HA_PrimaryAddressChange_PU_edit_i_s6: "在此上传您的居住证明文件：",
    PU_edit_header_HM: "编辑家庭成员",
    PU_edit_header_HP: "编辑家庭电话",
    PU_edit_header_NHC: "供注册人员审查的新联系人：非家庭成员联系人",
    PU_edit_header_NNHC1: "更新新的非家庭成员联系人",
    PU_edit_header_NNHC2: "添加新的非家庭成员联系人",
    PU_i_HomePhone: "家庭电话号码",
    PU_i_WorkPhone: "工作电话号码",
    PU_i_CellPhone: "手机号码",
    PU_i_Phone: "电话",
    PU_i_PrimaryE: "主要电子邮件",
    PU_i_SecondaryE: "次要电子邮件",
    PU_i_SMS: "短信到手机",
    PU_i_FirstName: "名字",
    PU_i_MiddleName: "中间名",
    PU_i_LastName: "姓氏",
    PU_i_Relationship: "关系",
    PU_i_Gender: "性别",
    PU_i_Male: "男",
    PU_i_Female: "女",
    PU_i_DOB: "出生日期",
    PU_i_DL: "驾驶执照号码",
    Relationships_NC_PU_add_s1:
        "对于所有的非户籍联系人，学校注册人员将在Infinite Campus中审查并添加新的联系人信息。",
    Relationships_HM_PU_edit_s1: "您不能更新学区分配的学生电子邮件地址。",
    Relationships_HM_PU_edit_s2:
        "通过选择接收手机短信，您同意并了解道格拉斯県学区可以通过数位通信（短信）与您联系，包括学校紧急通知。",
    PU_edit_header_MediaOpt: "媒体同意书选择退出确认书",
    Media_MB_PU_s1: "媒体封锁管制",
    Media_MB_PU_s2: "包括：所有信息，包括基本资料细节。",
    Media_MB_PU_s3: (
        <p>
            我们理解并尊重在某些情况下，学生和/或他们的家庭可能有合法隐私或安全问题。
        </p>
    ),
    Media_MB_PU_s4: (
        <p>
            <u>
                这种媒体同意的选择限制了我们的学校和学区发布任何有关学生的个人身份信息，包括他们的姓名、学校年级和学校照片等基本细节。
            </u>
        </p>
    ),
    Media_PU_AsAResultNote: (
        <p className="dialogue-bold">
            因此，该学生将不会被列入媒体报道，包括：
        </p>
    ),
    Media_MB_PU_s6: (
        <ul>
            <li>学校年鉴中的肖像部分（这包括他们的名字和学校照片）</li>
            <li>正式的班级（团体）照片</li>
            <li>
                任何类型的庆祝社交媒体帖子和/或学校的实体通知，例如，获得奖项的学生名单
            </li>
        </ul>
    ),
    Media_MB_PU_s7: (
        <p className="dialogue-bold">
            这是最严格的媒体同意选项，导致学生自动退出所有媒体类型。
        </p>
    ),
    Media_IM_PU_s1: "教学媒体",
    Media_IM_PU_s2: "包括：数字媒体*和/或上课时在线的社交媒体",
    Media_IM_PU_s3: (
        <p>
            道格拉斯县学区的学习机会经常鼓励我们的学生创造出对学校以外的现实世界有影响的作品。然而，本区理解，当这些项目涉及数字工具或社交媒体时，可能会伴随着对隐私的担忧。
        </p>
    ),
    Media_IM_PU_s4: (
        <p>
            <u>
                本媒体同意声明限制学生参与导致学校或学区公布学生基本信息（如：姓名、学校、年级和他们的学校照片）和班级工作（如：写作、绘图、绘画、摄影）的学习机会。
            </u>
        </p>
    ),
    Media_IM_PU_s5: (
        <ul>
            <li>公开可见/可访问或存档的视频、网络聊天、现场直播和播客。</li>
            <li>由外部组织发布的科学/学术报告</li>
        </ul>
    ),
    Media_IM_PU_s6: (
        <em>
            然而，这个选项仍然允许学生在安全的数位环境中工作，**如谷歌网站，学生的工作受到外界的保护。
        </em>
    ),
    Media_IM_PU_s7: (
        <p className="dialogue-bold">
            *数位媒体包括存储在计算机或互联网上的照片、视频、音频记录和文件。
        </p>
    ),
    Media_IM_PU_s8: (
        <p className="dialogue-bold">
            **安全的数位环境通常需要一个用户名和密码来查看学校以外的数字媒体。
        </p>
    ),
    Media_MC_PU_s2: "包括：我们学校、地区或新闻媒体的采访、照片或录音",
    Media_MC_PU_s3: (
        <p>
            我们定期庆祝学生和学校的成就。我们希望与我们的社区分享这一消息，包括在我们学校的网站和/或社交媒体帐户上。
        </p>
    ),
    Media_MC_PU_s4: (
        <p>
            <u>
                本媒体同意声明限制本学区、道格拉斯县学区学校和外部媒体组织在学术活动中对学生进行拍照或录像，或允许学生参与采访。
            </u>
        </p>
    ),
    Media_MC_PU_s5: (
        <ul>
            <li>在学生学校和/或学术环境中拍摄的照片或视频</li>
            <li>
                访问（音频或视频）来自地区、社区及社区发展部学校或外部媒体组织的代表
            </li>
        </ul>
    ),
    Media_MC_PU_s6: (
        <p className="dialogue-bold">
            在学校集会或其他大型学校聚会、体育赛事、校外实地考察或课外活动期间，没有隐私的期望。公共场所不能保证隐私。
        </p>
    ),
    PU_Q_header_RaceOpt: "种族/族裔选择退出确认书",
    Race_Q_Prefer_PU_s1: "给家长和学生的通知",
    Race_Q_Prefer_PU_s2:
        "根据美国教育部和科罗拉多州教育部的指导方针，家长和学生应该意识到，如果他们选择不回答由两部分组成的问题（如问题A和B所示），学区就必须根据包括观察的若干因素，代表学生识别一个族裔和种族。",
    PU_header_HC: "编辑健康状况",
    HealthCondition_PU: "健康状况",
    PU_MedInfo: "用药信息",
    PU_Header_EC: "编辑现有状况",
    Health_EC_edit_PU_s1:
        "通过提供评论并确认该健康状况不再适用，该健康状况将在 Infinite Campus 中立即标记为已解决。",
    PU_AdditionalComments: "补充说明",
    Health_EC_edit_PU_Comments: "注释",
    Health_ALT_add_PU_header: "添加危及生命的状况",
    Health_HV_add_PU_header: "添加新的听力/视力状况",
    Health_OA_add_PU_header: "添加一个过敏症",
    Health_MME_add_PU_header: "添加一个重大医疗事件状况",
    Health_OHC_add_PU_header: "添加一个新的健康状况",
    PU_UpdateQuestion: "您想更新这个健康状况吗？",
    PU_AddQuestion: "您想添加这种健康状况吗？",
    PU_DeleteQuestion: "你想删除这个健康状况吗？",

    NOTE_MedInfoAddtlComms:
        "药物信息和附加评论是家长/监护人向学校护士和其他学区人员提供有关学生健康状况有用信息的机会。输入的信息将被考虑，并在适当情况下用于为学生提供医疗服务，符合学区政策或州或联邦法律的要求。",
    NOTE_AdditionalComms:
        "附加说明是家长/监护人向学校护士和其他学区人员提供有关学生健康状况的有用信息的机会。输入的信息将被考虑，并酌情用于为学生提供符合区政策或州或联邦法律要求的保健服务。",

    NOTE_MedInfo:
        "药物信息是家长/监护人向学校护士和其他学区人员提供有关学生健康状况有用信息的机会。输入的信息将被考虑，并在适当情况下用于为学生提供医疗服务，符合学区政策或州或联邦法律的要求。",
    delete_HC: "删除健康状况",
    // Delete Popups
    delete_NHC: "删除当前非家庭成员联系人",
    Relationships_NC_PU_delete_s1: "您是否希望删除该联系人？",
    Relationships_NC_PU_NOTE1:
        "与该联系人的关系将在Infinite Campus中被标记为结束日期。",
    delete_NNHC: "删除新的：非家庭成员联系人",
    LoadingSVGMessage_s1: "请稍等，Express Check-In正在收集您的学生信息。",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Buttons /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Relationships_p3_header_button: "添加新的非家庭联系人",
    RemoveButton: "删除联系人",
    SaveButton: "保存更改",
    SubmitButton: "提交",
    UploadButton: "上传",
    ConfirmButton: "确认",
    CloseButton: "关闭",
    ContinueButton: "继续",
    CancelButton: "取消",
    DismissButton: "解雇",
    GuardianESignatureButton: "监护人电子签名",
    CompleteCheckinButton: "完成快速签到",
    NoLongerApplicableButton: "不再适用的健康状况",
    Health_p4_header_button: "添加新的危及生命的情况",
    Health_p5_header_button: "添加新的过敏状况",
    Health_p6_header_button: "添加新的听力/视力状况",
    Health_p7_header_button: "添加新的重大医疗事件",
    Health_p8_header_button: "添加新的健康状况",
    Household_p1_header_button: "添加新的主要地址",
    Household_p2_header_button: "添加辅助邮寄地址",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Table Headers (TH) /////////////////////////
    /// ////////////////////////////////////////////////////////////
    TH_AdditionalComments: "补充说明",
    TH_AddressLine1: "地址 (1)",
    TH_AddressLine2: "地址 (2)",
    TH_CellPhone: "手机号码",
    TH_City: "城市",
    TH_Condition: "状况",
    TH_Contact: "联系人",
    TH_Description: "说明",
    TH_Edit: "编辑",
    TH_EmailP: "电子邮件",
    TH_EmailS: "备用电子邮件",
    TH_Gender: "性别",
    TH_Guardian: "监护人",
    TH_HomePhone: "家庭电话号码",
    TH_MedInfo: "用药信息",
    TH_Member: "成员",
    TH_Name: "类型",
    TH_OtherPhone: "其他电话",
    TH_Phone: "电话",
    TH_Relationship: "关系",
    TH_Remove: "删除",
    "TH_Required/Optional": "必填/选填l",
    TH_SMS: "短信到手机",
    TH_State: "州",
    TH_StillApplicable: "健康状况是否仍然适用？",
    TH_Type: "类型",
    TH_Update: "更新",
    TH_WorkPhone: "工作电话号码",
    TH_Zip: "邮政编码",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Drop Down Values /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Relationship: "关系",
    "Emergency Contact": "紧急联系人",
    "Ex-Spouse": "前配偶",
    "Foster Parent/Child": "寄养父母/子女",
    Guardian: "监护人",
    "Host Parent": "寄宿父母",
    "Legal Guardian": "同居监护人",
    "Parent/Child": "父母/儿童",
    Physician: "医生",
    Sibling: "兄弟姐妹",
    Spouse: "配偶",
    "Step Parent/Child": "继父母/子女",
    "Temporary Guardian": "临时监护人",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Radio Buttons /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Yes: "是，我授权。",
    No: "不，我不授权。",
    /// ////////////////////////////////////////////////////////////
    /// //////////// Auxiliary /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Accord_header_status_c: "完毕",
    Accord_header_status_i: "关闭",
    Main_Nav_Welcome: "欢迎,",
    Main_Nav_HelpfulLinks: "有用的网址",
    // Main_Nav_GuardianDashboard: null,
    Main_Nav_LogOut: "登出",
    Main_Nav_HelpfulLinks_LI_s1: "联系我的学生的护士",
    Main_Nav_HelpfulLinks_LI_s2: "学术日历",
    Main_Nav_HelpfulLinks_LI_s3: "家长资源",
    Main_Nav_HelpfulLinks_LI_s4: "公交路线",
    Main_Nav_HelpfulLinks_LI_s5: "在线支付",
    Main_Nav_HelpfulLinks_LI_s6: "午餐菜单",
    Main_Nav_Exit: "出口",
    SchMessage_Header: "学校信息",

    Main_MissingHousehold_s1: "您的家庭信息丢失",
    Main_MissingHousehold_s2:
        "抱歉，您目前无法继续办理签到手续。请先联系您学生所在的学校解决此问题。",
    Main_MissingHousehold_s3:
        "如果您无法联系到学校的任何人，请致电720-433-0095联系学生数据和信息系统（SDIS）团队寻求帮助。",

    Main_BC_Location: "家",
    Main_GA_header: "请阅读并在下方签名",
    Main_GA_s1_header: "父母/法定监护人确认:",
    Main_GA_s1: "以下页面的表格只能由父母或法定监护人填写。",
    Main_GA_s2:
        "在下面输入我的名字，我明白这是在提供电子签名，并确认我是父母/法定监护人，",
    GA_Checkbox: "勾选此框，我确认我是父母或法定监护人",
    Main_PU_important: "重要的",
    Main_PD_s1: "欢迎使用快速签到",
    Main_PD_s2:
        "请完成所有学生的各部分以完成今年的签到。 每个部分都有许多页面，您可以按任何顺序完成。 在您完成每页的查看后，您将点击复选框以跟踪完成状态。",
    Main_PD_s3:
        "一旦进度条达到100%，您将提供电子签名确认完成本学年的签到。 您需要为每位学生单独完成签到。",
    Main_Complete_PU_s1: "所有部分已完成",
    Main_Complete_PU_s2:
        "感谢您完成所有必填部分。如果您需要更新任何部分，请点击“取消”按钮，并完成您希望更新的部分。",
    Main_Complete_PU_s3:
        "如果您准备完成学生的签到流程，请点击“监护人电子签名”按钮以完成。",
    SelectionChange_header: "更改选择",
    SelectionChange_Attention: "注意",
    SelectionChange_s1:
        "您即将更改之前的提交。如果您想进行更改，请点击继续，页面将标记为未完成。",
    SelectionChange_s2: "如果您希望保存您的更改，请记得勾选页面完成框。",

    Main_ESIG_s1: "父母/法定监护人的电子签名：",
    Main_ESIG_s2: "前几页的表格只能由父母或法定监护人填写。",
    Main_ESIG_s3:
        "我理解我正在提供一份电子签名，此签名将作为我提供给我的学生信息准确性和完整性的验证。",
    Main_ESIG_s4:
        "签署此表格将标记此学生的签到流程已完成。仍将提供额外的特定学校表格和费用页面。",
    Main_FinalComplete_PU_s1: "签到完成！",
    Main_FinalComplete_PU_s2: "您的学生已完成签到！",
    Main_FinalComplete_PU_s3: "下面的部分将根据需要在学年期间保持可更新状态。",
    Main_FinalComplete_PU_s4: "重要",
    Main_FinalComplete_PU_s5: "请尽快支付学生费用。",
    Fees_p1_header: null,
    Fees_p2_header: "学生费用选项 / 缴费",
    Fees_p2_s2: (
        <>
            所有可选费用选择和支付必须在 MySchoolBucks
            完成，作为快速签到过程的一部分。此外，学生的所有必要费用将在{" "}
            <a
                className="info-font-link"
                href="https://www.myschoolbucks.com"
                rel="noreferrer"
                target="_blank"
            >
                MySchoolBucks
            </a>{" "}
            上提供支付。
        </>
    ),

    /// ////////////////////////////////////////////////////////////
    /// //////////// Toast Messages /////////////////////////
    /// ////////////////////////////////////////////////////////////
    Toast_s1: "请至少选择一个居住选择",
    Toast_s2: "请提供电子邮件或选中复选框以接收纸质通信",
    Toast_s3: "请输入有效的电子邮件地址",
    Toast_s4: "请查看监护人确认框！",
    Toast_s5: "无法验证监护人信息。请联络资讯科技署(303) 387-0001",
    Toast_s6:
        "家庭和/或学生信息丢失!请再次联系您的学生的学校或先注销并試著再次登录。",
    Toast_s7: "需要药物治疗信息。",
    Toast_s8: "需要其他备注。",
    Toast_s9: "附加注释不得超过2000个字。",
    Toast_s10: "用药信息不得超过255个字。",
    Toast_s11: "请输入有关此健康状况的评论",
    Toast_s12: "请将评论限制为最多2000个字。",
    Toast_s13: "请输入有效的电话号码!长度必须为10位数。",
    Toast_s14: '请选择"是"或"否"',
    Toast_s15: '如果选择"媒体封锁管制"，则必须勾选所有3个框。',
    Toast_s16: '请选择"医疗补助授权"选项',
    Toast_s17: "请选择军事招募选项",
    Toast_s19: "请说明该学生是否是西班牙裔/拉丁裔。",
    Toast_s20: "请至少选择一个选项来指定学生的种族。",
    Toast_s21: "电话号码无效-必须是10位数？",
    Toast_s22: "您必须为此联系人提供至少一个电话号码。",
    Toast_s23: "电子邮件地址无效-请重新输入并重试",
    Toast_s24: "您必须为此联系人提供至少一个电话号码。",
    Toast_s25: "请选择性别",
    Toast_s26: "请至少选择一个机会",
    // Successfully ${action} the ${subject}
    Toast_s27: "已删除",
    Toast_s28: "已创建",
    Toast_s29: "已更新",
    Toast_s30: "已取回",
    // Subject Can Be:
    Toast_s31: "页面完成",
    Toast_s32: "行为准则确认书",
    Toast_s33: "沟通偏好",
    Toast_s34: "联系电子邮件",
    Toast_s35: "新的健康状况",
    Toast_s36: "健康状况",
    Toast_s37: "现有的健康状况",
    Toast_s38: "家庭电话",
    Toast_s39: "地址更改请求",
    Toast_s40: "语言选择",
    Toast_s41: "医疗补助报销的选择",
    Toast_s42: "军人关联",
    Toast_s43: "军人除外选择",
    Toast_s44: "种族族裔选择",
    Toast_s45: "非住户联系人",
    Toast_s46: "目前的非住户联系人",
    Toast_s47: "家庭住户成员",
    Toast_s48: "新联系人",
    Toast_s49: "居住地选项",
    Toast_s50: "志愿者协议",
    Toast_s51: "家长志愿者机会",
    Toast_s52: "您为一个或多个监护人选择了'是'，请选择一种翻译语言。"
};
/* eslint-enable */
