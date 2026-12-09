// 苏州优力克官网 - 轻量交互（无动画）
(function () {
  // 移动端菜单开关
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    });
    // 点击菜单项后自动收起
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 页脚年份
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // ---------------- 产品详情独立显示 ----------------
  var isEn = document.documentElement.lang === "en";

  var PRODUCTS = {
    zka: {
      img: "assets/img/mount-z-front-flange.jpg",
      title: "直连式前法兰（ZKA）",
      desc: "电机与丝杆同轴直连，宽度与高度尺寸小、集成度高，适合安装空间紧凑、需要前部固定的设备。",
      specs: [
        ["安装代码", "ZKA"],
        ["传动方式", "直连式（电机与丝杆同轴）"],
        ["安装形式", "前法兰"],
        ["适用缸型", "YLK40–YLK142"],
        ["行程范围", "按缸型选配（最大 2500mm）"],
        ["电机选项", "伺服电机 / 步进电机 / 直流无刷"]
      ],
      modes: ["紧凑机构", "水平推举", "精密装配", "自动化产线", "试验设备"]
    },
    zkb: {
      img: "assets/img/mount-z-side-flange.jpg",
      title: "直连式侧法兰（ZKB）",
      desc: "通过侧法兰固定，适合前部不便安装、侧面有安装面的机构，安装后整体更贴近设备本体。",
      specs: [
        ["安装代码", "ZKB"],
        ["传动方式", "直连式（电机与丝杆同轴）"],
        ["安装形式", "侧法兰"],
        ["适用缸型", "YLK40–YLK142"],
        ["行程范围", "按缸型选配（最大 2500mm）"],
        ["电机选项", "伺服电机 / 步进电机 / 直流无刷"]
      ],
      modes: ["侧面固定", "狭窄空间", "水平布置", "设备改造", "定位工装"]
    },
    zkd: {
      img: "assets/img/mount-z-guide-rod.jpg",
      title: "直连式导向杆（ZKD）",
      desc: "带导向杆结构，抗偏载与抗回转能力强，适合存在侧向力或需要防转的推举、顶升场合。",
      specs: [
        ["安装代码", "ZKD"],
        ["传动方式", "直连式（电机与丝杆同轴）"],
        ["安装形式", "导向杆（内置导向）"],
        ["适用缸型", "YLK40–YLK142"],
        ["抗偏载", "支持"],
        ["防转", "支持"]
      ],
      modes: ["侧向负载", "防转需求", "顶升定位", "冲压辅助", "精密导向"]
    },
    ska: {
      img: "assets/img/mount-s-front-flange.jpg",
      title: "折返式前法兰（SKA）",
      desc: "电机通过同步带与丝杆折返传动，整体长度更短，适合行程较大、安装长度受限的设备。",
      specs: [
        ["安装代码", "SKA"],
        ["传动方式", "折返式（同步带传动）"],
        ["安装形式", "前法兰"],
        ["适用缸型", "YLK50–YLK142"],
        ["特点", "整体长度短"],
        ["电机选项", "伺服电机 / 步进电机 / 减速机"]
      ],
      modes: ["长行程", "长度受限", "立式安装", "升降机构", "自动化设备"]
    },
    skb: {
      img: "assets/img/mount-s-side-flange.jpg",
      title: "折返式侧法兰（SKB）",
      desc: "折返传动配合侧法兰固定，在节省整体长度的同时利用设备侧面空间。",
      specs: [
        ["安装代码", "SKB"],
        ["传动方式", "折返式（同步带传动）"],
        ["安装形式", "侧法兰"],
        ["适用缸型", "YLK50–YLK142"],
        ["特点", "长度短 + 侧面固定"],
        ["电机选项", "伺服电机 / 步进电机 / 减速机"]
      ],
      modes: ["侧面固定", "空间紧凑", "水平推拉", "设备改造", "多轴布置"]
    },
    skh: {
      img: "assets/img/mount-s-rear-flange.jpg",
      title: "折返式后法兰（SKH）",
      desc: "电机后置、后部固定安装，适合中大型行程以及后部需要检修空间的设备。",
      specs: [
        ["安装代码", "SKH"],
        ["传动方式", "折返式（同步带传动）"],
        ["安装形式", "后法兰"],
        ["适用缸型", "YLK50–YLK142"],
        ["特点", "电机后置、便于检修"],
        ["电机选项", "伺服电机 / 步进电机 / 减速机"]
      ],
      modes: ["后部固定", "中大行程", "立式布置", "顶升机构", "便于检修"]
    },
    skd: {
      img: "assets/img/mount-s-guide-rod.jpg",
      title: "折返式导向杆（SKD）",
      desc: "折返结构配合导向杆，兼顾短长度与抗偏载能力，适合空间受限且有侧向负载的场合。",
      specs: [
        ["安装代码", "SKD"],
        ["传动方式", "折返式（同步带传动）"],
        ["安装形式", "导向杆（内置导向）"],
        ["适用缸型", "YLK50–YLK142"],
        ["抗偏载", "支持"],
        ["防转", "支持"]
      ],
      modes: ["短长度 + 导向", "侧向负载", "顶升定位", "狭窄空间", "防转需求"]
    },
    sqc: {
      img: "assets/img/mount-s-clevis.jpg",
      title: "折返式前鱼眼后单耳（SQC）",
      desc: "两端采用铰接形式，允许机构在运动过程中产生一定角度摆动，适合翻转、摆动类机构。",
      specs: [
        ["安装代码", "SQC"],
        ["传动方式", "折返式（同步带传动）"],
        ["安装形式", "前鱼眼 + 后单耳"],
        ["适用缸型", "YLK50–YLK142"],
        ["摆动角度", "允许一定角度摆动"],
        ["典型用途", "翻转 / 摆动机构"]
      ],
      modes: ["翻转机构", "摆动推拉", "连杆传动", "娱乐设备", "模拟平台"]
    },
    syj: {
      img: "assets/img/mount-s-y-joint.jpg",
      title: "折返式 Y 接头后单耳",
      desc: "Y 型接头配合后单耳铰接，适合连杆式推拉机构，安装与调试更灵活。",
      specs: [
        ["传动方式", "折返式（同步带传动）"],
        ["安装形式", "Y 接头 + 后单耳"],
        ["适用缸型", "YLK50–YLK142"],
        ["特点", "铰接灵活、适配连杆"],
        ["代码说明", "具体代码以最终选型确认为准"]
      ],
      modes: ["连杆推拉", "摆动机构", "翻转平台", "非标设备", "定制安装"]
    },
    platform: {
      img: "assets/img/platform.jpg",
      title: "伺服电动缸升降平台",
      desc: "由行走机构、电动控制机构、支撑机构组成的升降设备。电机驱动电动缸活塞做提升运动，额定推力、速度与位置通过伺服驱动器反馈到 PLC、上位机或 PC 进行精确控制。",
      specs: [
        ["控制方式", "伺服驱动 + PLC / 上位机"],
        ["定位方式", "单次精确定位 / 循环定位"],
        ["同步动作", "2 台及以上同步升降"],
        ["保压动作", "支持（配合压力传感器）"],
        ["远程控制", "手机 App / 无线遥控器"],
        ["安全性", "自锁功能，防止平台惯性下滑"]
      ],
      modes: ["四轮移动式", "两轮牵引式", "汽车改装式", "辅助自行式", "曲臂式", "剪叉式", "立柱式"]
    },
    press: {
      img: "assets/img/press.jpg",
      title: "智能伺服压装机",
      desc: "配合 YZJ-1000 运动控制器实现位置与压力的精确闭环控制，数据采集与曲线评估能力出色，适用于轴承压装、弹簧测试等高精度压装工艺。",
      specs: [
        ["压力控制精度", "≤1%"],
        ["位移定位精度", "0.01 mm"],
        ["曲线采样率", "≥800 次/秒"],
        ["采样频率", "最高 1600 Hz"],
        ["通讯方式", "TCP/IP · RS232 · RS485"],
        ["典型应用", "轴承压装 / 弹簧测试"]
      ],
      modes: ["压力模式", "位置模式", "相对压力模式", "压力保持", "触发停止", "质量检测", "曲线追溯"]
    },
    controller: {
      img: "assets/img/controller.jpg",
      title: "YZJ-1000 压机控制器",
      desc: "基于 ARM Cortex-M4 芯片专门为伺服压机定制的运动控制器，内置 24 位 ADC，支持多种总线通讯，PC 版与触摸屏版数控系统可选。",
      specs: [
        ["主控芯片", "ARM Cortex-M4"],
        ["采样精度", "24 位 ADC"],
        ["采样频率", "最高 1600 Hz"],
        ["分辨率", "1/200000"],
        ["通讯方式", "RS232 / RS485 / TCP/IP / MODBUS"],
        ["位移定位", "0.01 mm"]
      ],
      modes: ["PC 版数控系统", "触摸屏版", "DLL 动态链接库", "二次开发支持", "多路 IO 接口", "位移传感器接口"]
    }
  };

  var PRODUCTS_EN = {
    zka: {
      img: "assets/img/mount-z-front-flange.jpg",
      title: "Inline Front Flange (ZKA)",
      desc: "Motor and screw are connected on the same axis, giving a compact body with high integration — ideal for tight spaces with front mounting.",
      specs: [
        ["Mounting Code", "ZKA"],
        ["Drive Type", "Inline (motor and screw on one axis)"],
        ["Mounting", "Front flange"],
        ["Suitable Types", "YLK40–YLK142"],
        ["Stroke Range", "Per cylinder type (up to 2500mm)"],
        ["Motor Options", "Servo / stepper / brushless DC"]
      ],
      modes: ["Compact machines", "Horizontal pushing", "Precision assembly", "Automation lines", "Test equipment"]
    },
    zkb: {
      img: "assets/img/mount-z-side-flange.jpg",
      title: "Inline Side Flange (ZKB)",
      desc: "Side flange mounting for mechanisms where the front face is unavailable but the side offers a mounting surface.",
      specs: [
        ["Mounting Code", "ZKB"],
        ["Drive Type", "Inline (motor and screw on one axis)"],
        ["Mounting", "Side flange"],
        ["Suitable Types", "YLK40–YLK142"],
        ["Stroke Range", "Per cylinder type (up to 2500mm)"],
        ["Motor Options", "Servo / stepper / brushless DC"]
      ],
      modes: ["Side mounting", "Narrow spaces", "Horizontal layout", "Retrofit projects", "Positioning fixtures"]
    },
    zkd: {
      img: "assets/img/mount-z-guide-rod.jpg",
      title: "Inline Guide Rod (ZKD)",
      desc: "Built-in guide rod resists offset loads and rotation — suitable for lifting and pushing where side loads or anti-rotation are required.",
      specs: [
        ["Mounting Code", "ZKD"],
        ["Drive Type", "Inline (motor and screw on one axis)"],
        ["Mounting", "Guide rod (built-in guide)"],
        ["Suitable Types", "YLK40–YLK142"],
        ["Offset Load", "Supported"],
        ["Anti-rotation", "Supported"]
      ],
      modes: ["Side loads", "Anti-rotation", "Lifting & positioning", "Pressing support", "Precision guiding"]
    },
    ska: {
      img: "assets/img/mount-s-front-flange.jpg",
      title: "Reverse-parallel Front Flange (SKA)",
      desc: "Timing-belt drive with the motor folded back, giving a shorter overall length for long strokes in length-limited machines.",
      specs: [
        ["Mounting Code", "SKA"],
        ["Drive Type", "Reverse-parallel (timing belt)"],
        ["Mounting", "Front flange"],
        ["Suitable Types", "YLK50–YLK142"],
        ["Feature", "Short overall length"],
        ["Motor Options", "Servo / stepper / gearbox"]
      ],
      modes: ["Long strokes", "Length limited", "Vertical mounting", "Lifting mechanisms", "Automation equipment"]
    },
    skb: {
      img: "assets/img/mount-s-side-flange.jpg",
      title: "Reverse-parallel Side Flange (SKB)",
      desc: "Reverse-parallel drive combined with side flange mounting to save length while using the side of the machine.",
      specs: [
        ["Mounting Code", "SKB"],
        ["Drive Type", "Reverse-parallel (timing belt)"],
        ["Mounting", "Side flange"],
        ["Suitable Types", "YLK50–YLK142"],
        ["Feature", "Short length + side mounting"],
        ["Motor Options", "Servo / stepper / gearbox"]
      ],
      modes: ["Side mounting", "Tight spaces", "Horizontal push/pull", "Retrofit projects", "Multi-axis layout"]
    },
    skh: {
      img: "assets/img/mount-s-rear-flange.jpg",
      title: "Reverse-parallel Rear Flange (SKH)",
      desc: "Motor at the rear with rear flange mounting — suitable for medium and long strokes with rear maintenance access.",
      specs: [
        ["Mounting Code", "SKH"],
        ["Drive Type", "Reverse-parallel (timing belt)"],
        ["Mounting", "Rear flange"],
        ["Suitable Types", "YLK50–YLK142"],
        ["Feature", "Rear motor, easy maintenance"],
        ["Motor Options", "Servo / stepper / gearbox"]
      ],
      modes: ["Rear mounting", "Medium/long stroke", "Vertical layout", "Lifting", "Easy maintenance"]
    },
    skd: {
      img: "assets/img/mount-s-guide-rod.jpg",
      title: "Reverse-parallel Guide Rod (SKD)",
      desc: "Reverse-parallel structure with a guide rod, combining short length with resistance to offset loads.",
      specs: [
        ["Mounting Code", "SKD"],
        ["Drive Type", "Reverse-parallel (timing belt)"],
        ["Mounting", "Guide rod (built-in guide)"],
        ["Suitable Types", "YLK50–YLK142"],
        ["Offset Load", "Supported"],
        ["Anti-rotation", "Supported"]
      ],
      modes: ["Short + guided", "Side loads", "Lifting & positioning", "Tight spaces", "Anti-rotation"]
    },
    sqc: {
      img: "assets/img/mount-s-clevis.jpg",
      title: "Reverse-parallel Front Clevis (SQC)",
      desc: "Pivoting clevis at the front and single ear at the rear allow angular movement during travel — ideal for tilting and swinging mechanisms.",
      specs: [
        ["Mounting Code", "SQC"],
        ["Drive Type", "Reverse-parallel (timing belt)"],
        ["Mounting", "Front clevis + rear single ear"],
        ["Suitable Types", "YLK50–YLK142"],
        ["Angular Movement", "Limited pivot allowed"],
        ["Typical Use", "Tilting / swinging mechanisms"]
      ],
      modes: ["Tilting mechanisms", "Swinging push/pull", "Linkage drives", "Entertainment equipment", "Motion platforms"]
    },
    syj: {
      img: "assets/img/mount-s-y-joint.jpg",
      title: "Reverse-parallel Y-Joint",
      desc: "Y-joint with rear single ear — flexible for linkage-type push/pull mechanisms and easy to install and align.",
      specs: [
        ["Drive Type", "Reverse-parallel (timing belt)"],
        ["Mounting", "Y-joint + rear single ear"],
        ["Suitable Types", "YLK50–YLK142"],
        ["Feature", "Flexible pivoting, linkage friendly"],
        ["Code Note", "Exact code confirmed on selection"]
      ],
      modes: ["Linkage push/pull", "Swinging mechanisms", "Tilting platforms", "Custom machines", "Custom mounting"]
    },
    platform: {
      img: "assets/img/platform.jpg",
      title: "Servo Electric Cylinder Lifting Platform",
      desc: "A lifting device composed of a travel mechanism, electric control mechanism and support mechanism. Motor drive extends the cylinder rod; rated thrust, speed and position are precisely controlled via servo drive feedback to PLC, host computer or PC.",
      specs: [
        ["Control", "Servo drive + PLC / host computer"],
        ["Positioning", "Single-point / cyclic positioning"],
        ["Synchronization", "2+ cylinders synchronized"],
        ["Pressure Holding", "Supported (with pressure sensor)"],
        ["Remote Control", "Mobile app / wireless remote"],
        ["Safety", "Self-locking prevents platform drift"]
      ],
      modes: ["Four-wheel mobile", "Two-wheel towed", "Vehicle-mounted", "Self-propelled", "Articulated boom", "Scissor", "Mast"]
    },
    press: {
      img: "assets/img/press.jpg",
      title: "Intelligent Servo Press Machine",
      desc: "Precise closed-loop position and pressure control with the YZJ-1000 motion controller, excellent data acquisition and curve evaluation, suitable for bearing pressing, spring testing and other high-precision processes.",
      specs: [
        ["Pressure Accuracy", "≤1%"],
        ["Positioning Accuracy", "0.01 mm"],
        ["Curve Sampling", "≥800 times/s"],
        ["Sampling Frequency", "up to 1600 Hz"],
        ["Communication", "TCP/IP · RS232 · RS485"],
        ["Typical Uses", "Bearing pressing / spring testing"]
      ],
      modes: ["Pressure mode", "Position mode", "Relative pressure mode", "Pressure holding", "Trigger stop", "Quality detection", "Curve traceability"]
    },
    controller: {
      img: "assets/img/controller.jpg",
      title: "YZJ-1000 Press Controller",
      desc: "A motion controller customized for servo presses based on ARM Cortex-M4, with built-in 24-bit ADC and multiple bus communications; PC-based and touchscreen CNC systems available.",
      specs: [
        ["Processor", "ARM Cortex-M4"],
        ["Sampling Resolution", "24-bit ADC"],
        ["Sampling Frequency", "up to 1600 Hz"],
        ["Resolution", "1/200000"],
        ["Communication", "RS232 / RS485 / TCP/IP / MODBUS"],
        ["Positioning", "0.01 mm"]
      ],
      modes: ["PC-based CNC", "Touchscreen version", "DLL library", "Secondary development", "Multi-channel I/O", "Displacement sensor interface"]
    }
  };

  var MODES_LABEL = isEn ? "Mounting Options / Optional Configurations" : "安装方式 / 可选配置";
  var productData = isEn ? PRODUCTS_EN : PRODUCTS;

  var modal = document.getElementById("productModal");
  var modalImg = document.getElementById("modalImg");
  var modalTitle = document.getElementById("modalTitle");
  var modalDesc = document.getElementById("modalDesc");
  var modalSpecs = document.getElementById("modalSpecs");
  var modalModes = document.getElementById("modalModes");
  var modalClose = document.getElementById("modalClose");
  var modalCta = document.getElementById("modalCta");

  function openModal(key) {
    var p = productData[key];
    if (!p || !modal) return;
    modalImg.src = p.img;
    modalImg.alt = p.title;
    modalTitle.textContent = p.title;
    modalDesc.textContent = p.desc;
    modalSpecs.innerHTML = p.specs.map(function (s) {
      return '<div class="spec-item"><span>' + s[0] + '</span><strong>' + s[1] + '</strong></div>';
    }).join("");
    modalModes.innerHTML = '<h4>' + MODES_LABEL + '</h4><div class="mode-tags">' +
      p.modes.map(function (m) { return '<span>' + m + '</span>'; }).join("") + "</div>";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  var cards = document.querySelectorAll(".product-card[data-product]");
  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      openModal(card.getAttribute("data-product"));
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.getAttribute("data-product"));
      }
    });
  });

  if (modal) {
    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    modalCta.addEventListener("click", closeModal);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  // ---------------- 咨询表单：调用访客本机邮件客户端发送 ----------------
  var FORM_EMAIL = "525130959@qq.com";

  var contactForm = document.getElementById("contactForm");
  var formStatus = document.getElementById("formStatus");

  function setFormStatus(text, type) {
    if (!formStatus) return;
    formStatus.textContent = text;
    formStatus.className = "form-status " + (type === "error" ? "is-error" : "is-success");
    formStatus.hidden = false;
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var nameInput = contactForm.querySelector('[name="name"]');
      var phoneInput = contactForm.querySelector('[name="phone"]');
      var msgInput = contactForm.querySelector('[name="message"]');
      var name = nameInput ? nameInput.value.trim() : "";
      var phone = phoneInput ? phoneInput.value.trim() : "";
      var message = msgInput ? msgInput.value.trim() : "";

      if (!name || !phone) {
        setFormStatus(
          isEn ? "Please fill in your name / company and phone number."
               : "请填写姓名/公司和联系电话。",
          "error"
        );
        return;
      }

      var subject = (isEn ? "Website Inquiry" : "网站询价") + " - " + name;
      var lines = isEn
        ? [
            "Name / Company: " + name,
            "Phone: " + phone,
            "Requirements: " + (message || "-"),
            "",
            "Source: " + (location.href || ""),
            "Time: " + new Date().toLocaleString()
          ]
        : [
            "姓名 / 公司：" + name,
            "联系电话：" + phone,
            "需求描述：" + (message || "（未填写）"),
            "",
            "来源：" + (location.href || ""),
            "时间：" + new Date().toLocaleString()
          ];
      var body = lines.join("\n");

      var mailto =
        "mailto:" + FORM_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      window.location.href = mailto;
      setFormStatus(
        isEn
          ? "Your email app has been opened with the filled details — click Send to deliver it to " + FORM_EMAIL + "."
          : "已自动打开邮件并填入您填写的内容，点击「发送」即可送达 " + FORM_EMAIL + "；如未弹出邮件窗口，请直接发送至该邮箱。",
        "success"
      );
    });
  }
})();
