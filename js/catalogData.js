/**
 * SREE DESIGNERS & BOUTIQUE — MASTER CATALOG DATA
 * Comprehensive universal seed products for all signature categories and custom cuts.
 * Ensures consistent, rich catalog display across all devices, browsers, and private tabs.
 */

const MASTER_TAG_CONFIG = {
  categories: [
    "Bridal Blouse & Maggam Work",
    "Hand Embroidered Blouses",
    "Machine Embroidered Blouse",
    "Zardozi Work",
    "Kurtis & Chudidhar",
    "Lehengas & Festive Couture",
    "Frocks & Gowns"
  ],
  necklines: [
    "Boat Neck",
    "V-Neck",
    "Sweetheart Neck",
    "Round / U-Neck",
    "Square Neck",
    "Keyhole Back",
    "High Neck / Collar"
  ],
  sleeves: [
    "Puff Sleeve",
    "Elbow Length Sleeve",
    "Sheer / Net Sleeve",
    "Cap Sleeve",
    "Sleeveless",
    "Full Sleeve",
    "Ruffle Sleeve"
  ],
  works: [
    "Cutwork",
    "Aari Work",
    "Maggam Work",
    "Zardozi Work",
    "Kundan / Stone Work",
    "Machine Embroidery",
    "Pearl / Bead Work"
  ],
  featuredMainTabs: [
    "Boat Neck",
    "Puff Sleeve",
    "Cutwork",
    "V-Neck"
  ],
  trendingCuts: [
    { title: "Boat Neck Designs", tag: "Boat Neck", enabled: true },
    { title: "Puff Sleeve Blouses", tag: "Puff Sleeve", enabled: true },
    { title: "V-Neck Maggam Blouses", tag: "V-Neck", enabled: true },
    { title: "Cutwork Blouse Designs", tag: "Cutwork", enabled: true },
    { title: "Off-Shoulder Blouses", tag: "Off-Shoulder", enabled: true },
    { title: "Sweetheart Neck Blouses", tag: "Sweetheart Neck", enabled: true }
  ]
};

function getActiveTrendingCuts() {
  if (typeof localStorage !== 'undefined') {
    try {
      const saved = localStorage.getItem('sree_trending_cuts');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch(e) {}
  }
  return JSON.parse(JSON.stringify(MASTER_TAG_CONFIG.trendingCuts));
}

function saveActiveTrendingCuts(cuts) {
  if (typeof localStorage !== 'undefined' && Array.isArray(cuts)) {
    try {
      localStorage.setItem('sree_trending_cuts', JSON.stringify(cuts));
    } catch(e) {}
  }
}

function getActiveTagConfig() {
  if (typeof localStorage !== 'undefined') {
    try {
      const saved = localStorage.getItem('sree_tag_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          categories: Array.from(new Set([...MASTER_TAG_CONFIG.categories, ...(parsed.categories || [])])),
          necklines: Array.from(new Set([...MASTER_TAG_CONFIG.necklines, ...(parsed.necklines || [])])),
          sleeves: Array.from(new Set([...MASTER_TAG_CONFIG.sleeves, ...(parsed.sleeves || [])])),
          works: Array.from(new Set([...MASTER_TAG_CONFIG.works, ...(parsed.works || [])])),
          featuredMainTabs: Array.from(new Set([...(parsed.featuredMainTabs || MASTER_TAG_CONFIG.featuredMainTabs)]))
        };
      }
    } catch (e) {}
  }
  return JSON.parse(JSON.stringify(MASTER_TAG_CONFIG));
}

function saveActiveTagConfig(cfg) {
  if (typeof localStorage !== 'undefined' && cfg) {
    try {
      localStorage.setItem('sree_tag_config', JSON.stringify(cfg));
    } catch (e) {}
  }
}

const MASTER_CATALOG = [
    {
        "id": "prod-1794713200000",
        "title": "Minimal Hand Embroidery Silk Blouse with Contrast Magenta Sleeve",
        "slug": "minimal-hand-embroidery-silk-blouse-contrast-magenta-sleeve",
        "description": "• Design Style: Minimal embroidery blouse designed for comfort and class — perfect for daily wear, office looks, and small festive functions.\n• Embroidery Work: Handcrafted needlework accents along the neckline and contrast sleeve border.\n• Fabric & Lining: Pure silk fabric in olive sage paired with contrast magenta zari-striped sleeves, finished with breathable cotton inner lining.\n• Stitching & Fit: Tailored to your exact measurements with comfortable 2-inch inner margins for future adjustments.",
        "starting_price": 2200,
        "main_image_url": "assets/images/blouse_minimal_olive_magenta_sleeve.jpg",
        "images": [
            {
                "id": "sub-olive-magenta-1",
                "image_url": "assets/images/blouse_minimal_olive_magenta_front.jpg"
            },
            {
                "id": "sub-olive-magenta-2",
                "image_url": "assets/images/blouse_minimal_olive_magenta_detail.jpg"
            }
        ],
        "tags": [
            "Hand Embroidered Blouses",
            "Bridal Blouse & Maggam Work",
            "Simple Blouse",
            "Embroidery Blouse",
            "Round / U-Neck",
            "Elbow Length Sleeve"
        ],
        "instagram_url": "https://www.instagram.com/p/DWVmIxCE_lP/",
        "is_published": true,
        "is_featured": true,
        "updated_at": "2026-11-15T10:00:00.000Z"
    },
    {
        "id":  "prod-1793719000000",
        "title":  "Pastel Green Aari Work Blouse with Brocade Sleeves \u0026 Tie-Up Back",
        "slug":  "pastel-green-aari-work-blouse-brocade-sleeves-tie-up-back",
        "description":  "• Design Style: Elegant pistachio green blouse with intricate hand aari embroidery, rich brocade sleeves, and tie-up back with tassel latkans.\n• Embroidery Work: Gold zardozi, beads, and stone detailing crafted by master artisans in Coimbatore.\n• Fabric \u0026 Lining: Pure raw silk with soft cotton inner lining and padded cups.\n• Stitching \u0026 Fit: Custom tailored to your exact measurements with 2-inch alteration margins.",
        "starting_price":  2400,
        "main_image_url":  "assets/images/blouse_pastel_green_aari_front.jpg",
        "images":  [
                       {
                           "id":  "sub-green-1",
                           "image_url":  "assets/images/blouse_pastel_green_aari_back.jpg"
                       }
                   ],
        "tags":  [
                     "Bridal Blouse \u0026 Maggam Work",
                     "Hand Embroidered Blouses",
                     "Aari Work",
                     "Zardozi Work",
                     "Brocade Sleeve"
                 ],
        "instagram_url":  "https://www.instagram.com/p/Dfrh0xOEz9m/",
        "is_published":  true,
        "is_featured":  true,
        "updated_at":  "2026-11-14T16:30:00.000Z"
    },
    {
        "id":  "prod-1791026848751",
        "title":  "Royal Blue Silk Blouse Design with Gold Machine Embroidery",
        "slug":  "royal-blue-silk-blouse-design-with-gold-machine-embroidery",
        "description":  "• Design Style: Royal blue silk blouse with classic neckline and comfortable fit.\n• Embroidery Work: High-density gold machine embroidery with floral borders and fine bead detailing.\n• Fabric \u0026 Lining: Pure silk fabric with soft cotton inner lining.\n• Stitching \u0026 Fit: Built-in padded cups with extra inner margins for easy size adjustment.",
        "starting_price":  1200,
        "main_image_url":  "assets/images/custom/prod_custom_img_1.jpg",
        "tags":  [
                     "Machine Embroidered Blouse",
                     "Round / U-Neck"
                 ],
        "images":  [
                       {
                           "id":  "sub-1791026848751-0",
                           "image_url":  "assets/images/custom/prod_custom_img_2.jpg"
                       }
                   ],
        "instagram_url":  "",
        "is_published":  true,
        "is_featured":  false,
        "updated_at":  "2026-11-11T16:13:42.862Z"
    },
    {
        "id":  "prod-1794322326373",
        "title":  "Magenta Pink Blouse Design with Gold Machine Embroidery",
        "slug":  "magenta-pink-blouse-design-with-gold-machine-embroidery",
        "description":  "• Design Style: Magenta pink blouse with classic U-neck design and matching embroidered sleeves.\n• Embroidery Work: Intricate gold machine embroidery with delicate floral border detailing.\n• Fabric \u0026 Lining: Smooth silk fabric tailored with comfortable pure cotton lining.\n• Stitching \u0026 Fit: Perfect fitting blouse with inner margins for alterations.",
        "starting_price":  1900,
        "main_image_url":  "assets/images/custom/prod_custom_img_3.jpg",
        "tags":  [
                     "Machine Embroidered Blouse",
                     "Round / U-Neck"
                 ],
        "images":  [
                       {
                           "id":  "sub-1794322326373-0",
                           "image_url":  "assets/images/custom/prod_custom_img_4.jpg"
                       }
                   ],
        "instagram_url":  "https://www.instagram.com/p/DfSAnUAE3Fe/?utm_source=ig_web_copy_link\u0026dlrf=MzRlODBiNWFlZA==\u0026srtk=MzRlODBiNWFlZA==",
        "is_published":  true,
        "is_featured":  false,
        "updated_at":  "2026-11-10T14:52:07.775Z"
    },
    {
        "id":  "prod-1793718908867",
        "title":  "Simple Designer Silk Blouse Design with Hand Aari Work",
        "slug":  "simple-designer-silk-blouse-design-with-hand-aari-work",
        "description":  "• Design Style: Elegant silk blouse with stylish neckline and comfortable sleeves.\n• Embroidery Work: Fine hand aari embroidery with gold zari and beads.\n• Fabric \u0026 Lining: Pure raw silk with soft cotton inner lining.\n• Stitching \u0026 Fit: Custom boutique fitting with padded cups and extra margins.",
        "starting_price":  2800,
        "main_image_url":  "assets/images/custom/prod_custom_img_5.jpg",
        "tags":  [
                     "Hand Embroidered Blouses",
                     "Aari Work"
                 ],
        "images":  [
                       {
                           "id":  "sub-1793718908867-0",
                           "image_url":  "assets/images/custom/prod_custom_img_6.jpg"
                       }
                   ],
        "instagram_url":  "https://www.instagram.com/p/DcxFk9Ck0iH/?utm_source=ig_web_copy_link\u0026cplk=MzRlODBiNWFlZA==\u0026srtk=MzRlODBiNWFlZA==",
        "is_published":  true,
        "is_featured":  false,
        "updated_at":  "2026-11-03T15:15:13.307Z"
    },
    {
        "id":  "prod-1793718876094",
        "title":  "Royal Blue Blouse Design with Gold Machine Embroidery",
        "slug":  "royal-blue-blouse-design-with-gold-machine-embroidery",
        "description":  "• Design Style: Royal blue blouse featuring floral and leaf border work on neckline and sleeves.\n• Embroidery Work: Intricate gold machine embroidery with delicate golden butti work throughout.\n• Fabric \u0026 Lining: Rich silk fabric paired with soft cotton lining for all-day comfort.\n• Stitching \u0026 Fit: Neat boutique finish with alteration margins.",
        "starting_price":  1800,
        "main_image_url":  "assets/images/custom/prod_custom_img_7.jpg",
        "tags":  [
                     "Machine Embroidered Blouse",
                     "Round / U-Neck"
                 ],
        "images":  [
                       {
                           "id":  "sub-1793718876093-0",
                           "image_url":  "assets/images/custom/prod_custom_img_8.jpg"
                       },
                       {
                           "id":  "sub-1793718876093-1",
                           "image_url":  "assets/images/custom/prod_custom_img_9.jpg"
                       }
                   ],
        "instagram_url":  "https://www.instagram.com/p/DdBfEg3k4Ar/?utm_source=ig_web_copy_link\u0026dlrf=MzRlODBiNWFlZA==\u0026srtk=MzRlODBiNWFlZA==",
        "is_published":  true,
        "is_featured":  false,
        "updated_at":  "2026-11-03T15:14:40.785Z"
    },
    {
        "id":  "prod-1793718814048",
        "title":  "Teal Green Blouse Design with Pink Machine Embroidery",
        "slug":  "teal-green-blouse-design-with-pink-machine-embroidery",
        "description":  "• Design Style: Simple and elegant teal green blouse with magenta floral detailing along neckline and sleeves.\n• Embroidery Work: Neat machine embroidery with tiny floral butti motifs across the blouse.\n• Fabric \u0026 Lining: Lightweight raw silk with breathable cotton inner lining.\n• Stitching \u0026 Fit: Tailored comfort fit with side margins for easy adjustment.",
        "starting_price":  1800,
        "main_image_url":  "assets/images/custom/prod_custom_img_10.jpg",
        "tags":  [
                     "Machine Embroidered Blouse"
                 ],
        "images":  [
                       {
                           "id":  "sub-1793718814047-0",
                           "image_url":  "assets/images/custom/prod_custom_img_11.jpg"
                       }
                   ],
        "instagram_url":  "https://www.instagram.com/p/DdDrPkIDYgc/?utm_source=ig_web_copy_link\u0026mdxt=MzRlODBiNWFlZA==\u0026srtk=MzRlODBiNWFlZA==",
        "is_published":  true,
        "is_featured":  false,
        "updated_at":  "2026-11-03T15:13:37.983Z"
    },
    {
        "id":  "prod-1793718780247",
        "title":  "Lime Green Blouse Design with Blue Floral Machine Embroidery",
        "slug":  "lime-green-blouse-design-with-blue-floral-machine-embroidery",
        "description":  "• Design Style: Fresh lime green blouse with beautiful blue floral borders on neckline and sleeves.\n• Embroidery Work: High-density machine embroidery with contrast color combinations.\n• Fabric \u0026 Lining: Pure raw silk paired with pure cotton lining.\n• Stitching \u0026 Fit: Custom stitching with comfortable fit and alteration margins.",
        "starting_price":  1800,
        "main_image_url":  "assets/images/custom/prod_custom_img_12.jpg",
        "tags":  [
                     "Machine Embroidered Blouse"
                 ],
        "images":  [
                       {
                           "id":  "sub-1793718780246-0",
                           "image_url":  "assets/images/custom/prod_custom_img_13.jpg"
                       }
                   ],
        "instagram_url":  "https://www.instagram.com/p/DdGr75Zk5aw/?utm_source=ig_web_copy_link\u0026xtok=MzRlODBiNWFlZA==\u0026srtk=MzRlODBiNWFlZA==",
        "is_published":  true,
        "is_featured":  false,
        "updated_at":  "2026-11-03T15:13:02.853Z"
    },
    {
        "id":  "prod-1793718717519",
        "title":  "Bridal Red Peacock Blouse Design with Gold Maggam Work",
        "slug":  "bridal-red-peacock-blouse-design-with-gold-maggam-work",
        "description":  "• Design Style: Stunning bridal red blouse with traditional peacock motifs on sleeves and neckline.\n• Embroidery Work: Rich gold maggam embroidery with antique zari, beads, and stone work.\n• Fabric \u0026 Lining: Muhurtham bridal raw silk with soft cotton lining and padded cups.\n• Stitching \u0026 Fit: Perfect wedding fit with trial fitting assurance in Coimbatore.",
        "starting_price":  2000,
        "main_image_url":  "assets/images/custom/prod_custom_img_14.jpg",
        "tags":  [
                     "Bridal Blouse \u0026 Maggam Work",
                     "Maggam Work",
                     "Round / U-Neck"
                 ],
        "images":  [
                       {
                           "id":  "sub-1793718717518-0",
                           "image_url":  "assets/images/custom/prod_custom_img_15.jpg"
                       }
                   ],
        "instagram_url":  "https://www.instagram.com/p/DdkkUflE40A/?utm_source=ig_web_copy_link\u0026exln=MzRlODBiNWFlZA==\u0026srtk=MzRlODBiNWFlZA==",
        "is_published":  true,
        "is_featured":  true,
        "updated_at":  "2026-11-03T15:12:00.726Z"
    },
    {
        "id":  "prod-1793718649294",
        "title":  "Rust Red Net Sleeve Blouse Design with Gold Aari Work",
        "slug":  "rust-red-net-sleeve-blouse-design-with-gold-aari-work",
        "description":  "• Design Style: Rust red silk blouse featuring sheer net sleeves with gold border embroidery.\n• Embroidery Work: Handcrafted aari work with delicate floral motifs and fine neck borders.\n• Fabric \u0026 Lining: Premium silk with soft cotton lining for maximum comfort.\n• Stitching \u0026 Fit: Custom tailored fit with extra inner seam margins.",
        "starting_price":  2700,
        "main_image_url":  "assets/images/custom/prod_custom_img_16.jpg",
        "tags":  [
                     "Hand Embroidered Blouses",
                     "Sheer / Net Sleeve",
                     "Aari Work"
                 ],
        "images":  [
                       {
                           "id":  "sub-1793718649293-0",
                           "image_url":  "assets/images/custom/prod_custom_img_17.jpg"
                       }
                   ],
        "instagram_url":  "https://www.instagram.com/p/DdptRzQE0XR/?utm_source=ig_web_copy_link\u0026xtok=MzRlODBiNWFlZA==\u0026srtk=MzRlODBiNWFlZA==",
        "is_published":  true,
        "is_featured":  false,
        "updated_at":  "2026-11-03T15:10:51.669Z"
    },
    {
        "id":  "prod-1793691677040",
        "title":  "Deep Purple Blouse Design with Green \u0026 Gold Maggam Work",
        "slug":  "deep-purple-blouse-design-with-green-gold-maggam-work",
        "description":  "• Design Style: Rich purple blouse featuring green and gold floral embroidery on neckline and sleeves.\n• Embroidery Work: Layered hand maggam work with antique gold zari and stone work.\n• Fabric \u0026 Lining: Pure silk fabric with breathable cotton lining.\n• Stitching \u0026 Fit: Tailored to your measurements with alteration margins.",
        "starting_price":  1650,
        "main_image_url":  "assets/images/custom/prod_custom_img_18.jpg",
        "tags":  [
                     "Hand Embroidered Blouses",
                     "Maggam Work",
                     "Elbow Length Sleeve"
                 ],
        "images":  [
                       {
                           "id":  "sub-1793691677039-0",
                           "image_url":  "assets/images/custom/prod_custom_img_19.jpg"
                       }
                   ],
        "instagram_url":  "https://www.instagram.com/p/DeGDRT4k2yp/?rpxt=cjlqeHg4eWtsaXNo",
        "is_published":  true,
        "is_featured":  false,
        "updated_at":  "2026-11-03T07:41:18.904Z"
    },
    {
        "id":  "prod-real-bridal-kanchipuram-red",
        "is_featured":  true,
        "title":  "Bridal Red Cutwork Blouse Design with Kanchipuram Zari Border",
        "slug":  "bridal-red-cutwork-blouse-design-with-kanchipuram-zari-border",
        "description":  "• Design Style: Bridal red pure silk blouse with sweetheart front neck and scalloped cutwork back neck.\n• Embroidery Work: Heavy gold zardozi maggam work with floral aari work and sparkling kundan stones.\n• Fabric \u0026 Lining: Pure silk with genuine Kanchipuram golden zari border and comfortable cotton lining.\n• Stitching \u0026 Fit: Built-in padded cups, neat inner finish, and extra margins for wedding muhurtham.",
        "starting_price":  4500,
        "main_image_url":  "assets/images/blouse_bridal_kanchipuram_red_flatlay.webp",
        "tags":  [
                     "Bridal Blouse \u0026 Maggam Work",
                     "Cutwork",
                     "Sweetheart Neck",
                     "Elbow Length Sleeve",
                     "Zardozi Work"
                 ],
        "images":  [
                       {
                           "id":  "sub-bkr-1",
                           "image_url":  "assets/images/blouse_bridal_kanchipuram_red_flatlay.webp"
                       },
                       {
                           "id":  "sub-bkr-2",
                           "image_url":  "assets/images/blouse_bridal_kanchipuram_red_back.webp"
                       },
                       {
                           "id":  "sub-bkr-3",
                           "image_url":  "assets/images/blouse_bridal_kanchipuram_red_front.webp"
                       }
                   ],
        "instagram_url":  "",
        "is_published":  true,
        "updated_at":  "2026-11-03T06:29:13.728Z"
    },
    {
        "id":  "prod-real-wine-purple-puff-sleeve",
        "is_featured":  false,
        "title":  "Wine Purple Puff Sleeve Blouse Design with Turquoise Kundan Work",
        "slug":  "wine-purple-puff-sleeve-blouse-design-with-turquoise-kundan-work",
        "description":  "• Design Style: Deep wine purple silk blouse pairing traditional South Indian puff sleeves with grand maggam work.\n• Embroidery Work: Turquoise blue kundan stones and antique gold zardozi vines on neckline and sleeves.\n• Fabric \u0026 Lining: Pure raw silk with Kanchipuram brocade zari pleats and soft cotton lining.\n• Stitching \u0026 Fit: Perfect fit for wedding receptions and engagement sarees with built-in pads.",
        "starting_price":  3800,
        "main_image_url":  "assets/images/blouse_wine_purple_puff_sleeve_detail.webp",
        "tags":  [
                     "Bridal Blouse \u0026 Maggam Work",
                     "Puff Sleeve",
                     "Kundan / Stone Work",
                     "Elbow Length Sleeve"
                 ],
        "images":  [
                       {
                           "id":  "main",
                           "image_url":  "assets/images/blouse_wine_purple_puff_sleeve_front.webp"
                       }
                   ],
        "instagram_url":  "",
        "is_published":  true,
        "updated_at":  "2026-11-03T06:30:29.024Z"
    },
    {
        "id":  "prod-real-rani-pink-french-knot",
        "is_featured":  false,
        "title":  "Rani Pink Blouse Design with Turquoise Floral Aari Work",
        "slug":  "rani-pink-blouse-design-with-turquoise-floral-aari-work",
        "description":  "• Design Style: Vibrant Rani pink blouse with floral aari motifs and elbow-length sleeves.\n• Embroidery Work: Handcrafted turquoise French knot flowers with gold zardozi vines and micro beads.\n• Fabric \u0026 Lining: Pure raw silk with pure cotton lining for all-day comfort.\n• Stitching \u0026 Fit: Tailored with comfortable bust padding and alteration margins.",
        "starting_price":  3600,
        "main_image_url":  "assets/images/blouse_rani_pink_french_knot_front.webp",
        "tags":  [
                     "Hand Embroidered Blouses",
                     "Aari Work",
                     "Elbow Length Sleeve"
                 ],
        "images":  [
                       {
                           "id":  "sub-rpf-1",
                           "image_url":  "assets/images/blouse_rani_pink_french_knot_front.webp"
                       },
                       {
                           "id":  "sub-rpf-2",
                           "image_url":  "assets/images/blouse_rani_pink_french_knot_angle.webp"
                       },
                       {
                           "id":  "sub-rpf-3",
                           "image_url":  "assets/images/blouse_rani_pink_french_knot_back.webp"
                       },
                       {
                           "id":  "sub-rpf-4",
                           "image_url":  "assets/images/blouse_rani_pink_french_knot_closeup.webp"
                       }
                   ]
    },
    {
        "id":  "prod-real-crimson-red-tissue-scallop",
        "is_featured":  false,
        "title":  "Red Scallop Cutwork Blouse Design with Gold Tissue Sleeve",
        "slug":  "red-scallop-cutwork-blouse-design-with-gold-tissue-sleeve",
        "description":  "• Design Style: Crimson red silk blouse with golden tissue elbow sleeves and deep U-back neck.\n• Embroidery Work: Scalloped cutwork border embroidery with floral aari vines and micro beads.\n• Fabric \u0026 Lining: Lightweight pure silk with soft pre-shrunk cotton lining.\n• Stitching \u0026 Fit: Custom stitching with padded cups and side margins.",
        "starting_price":  2600,
        "main_image_url":  "assets/images/blouse_red_tissue_scallop_sleeve.webp",
        "tags":  [
                     "Bridal Blouse \u0026 Maggam Work",
                     "Cutwork",
                     "Round / U-Neck",
                     "Sheer / Net Sleeve"
                 ],
        "images":  [
                       {
                           "id":  "main",
                           "image_url":  "assets/images/blouse_red_tissue_scallop_back.webp"
                       }
                   ],
        "instagram_url":  "",
        "is_published":  true,
        "updated_at":  "2026-11-03T15:20:03.345Z"
    },
    {
        "id":  "prod-real-silver-grey-purple-keyhole",
        "is_featured":  false,
        "title":  "Silver Grey Keyhole Back Blouse Design with Purple Kundan Work",
        "slug":  "silver-grey-keyhole-back-blouse-design-with-purple-kundan-work",
        "description":  "• Design Style: Metallic silver-grey blouse with circular keyhole back neck and contrast purple border.\n• Embroidery Work: Two-tier gold kundan stone borders with beadwork and stone buttas.\n• Fabric \u0026 Lining: Pure silk fabric with breathable cotton lining.\n• Stitching \u0026 Fit: Modern elegant fit tailored for reception and party sarees.",
        "starting_price":  3500,
        "main_image_url":  "assets/images/blouse_silver_grey_keyhole_back.webp",
        "tags":  [
                     "Hand Embroidered Blouses",
                     "Keyhole Back",
                     "Boat Neck",
                     "Kundan / Stone Work"
                 ],
        "images":  [
                       {
                           "id":  "sub-sgp-1",
                           "image_url":  "assets/images/blouse_silver_grey_keyhole_back.webp"
                       }
                   ]
    },
    {
        "id":  "prod-real-magenta-emerald-kundan",
        "is_featured":  false,
        "title":  "Magenta Pink Keyhole Back Blouse Design with Emerald Kundan Work",
        "slug":  "magenta-pink-keyhole-back-blouse-design-with-emerald-kundan-work",
        "description":  "• Design Style: Magenta pink pure silk blouse featuring an elegant teardrop keyhole back neck.\n• Embroidery Work: Emerald green kundan stones and antique gold beads on neckline and elbow sleeves.\n• Fabric \u0026 Lining: Pure silk with soft cotton inner lining.\n• Stitching \u0026 Fit: Structured bridal seams with extra margins for easy alterations.",
        "starting_price":  3200,
        "main_image_url":  "assets/images/blouse_magenta_emerald_kundan_back.webp",
        "tags":  [
                     "Hand Embroidered Blouses",
                     "Keyhole Back",
                     "Kundan / Stone Work",
                     "Elbow Length Sleeve"
                 ],
        "images":  [
                       {
                           "id":  "sub-mek-1",
                           "image_url":  "assets/images/blouse_magenta_emerald_kundan_back.webp"
                       },
                       {
                           "id":  "sub-mek-2",
                           "image_url":  "assets/images/blouse_magenta_emerald_kundan_sleeve.webp"
                       },
                       {
                           "id":  "sub-mek-3",
                           "image_url":  "assets/images/blouse_magenta_emerald_kundan_angle.webp"
                       }
                   ]
    },
    {
        "id":  "prod-real-rani-pink-jacquard-floral",
        "is_featured":  false,
        "title":  "Rani Pink Jacquard Blouse Design with Floral French Knot Border",
        "slug":  "rani-pink-jacquard-blouse-design-with-floral-french-knot-border",
        "description":  "• Design Style: Self-textured chevron jacquard silk in bright Rani pink with classic U-neck.\n• Embroidery Work: Turquoise and antique gold French knot flower garland border on neck and sleeves.\n• Fabric \u0026 Lining: Pure jacquard silk with soft cotton lining.\n• Stitching \u0026 Fit: Lightweight comfortable fit for festivals and temple visits.",
        "starting_price":  2800,
        "main_image_url":  "assets/images/blouse_rani_pink_jacquard_sleeve.webp",
        "tags":  [
                     "Machine Embroidered Blouse",
                     "Round / U-Neck"
                 ],
        "images":  [
                       {
                           "id":  "main",
                           "image_url":  "assets/images/blouse_rani_pink_jacquard_back.webp"
                       }
                   ],
        "instagram_url":  "",
        "is_published":  true,
        "updated_at":  "2026-11-03T15:17:43.227Z"
    },
    {
        "id":  "prod-real-crimson-red-maggam",
        "is_featured":  true,
        "title":  "Bridal Red Cutwork Back Neck Blouse Design with Heavy Maggam Work",
        "slug":  "bridal-red-cutwork-back-neck-blouse-design-with-heavy-maggam-work",
        "description":  "• Design Style: Grand bridal red silk blouse featuring a scalloped cutwork back neck with sheer net.\n• Embroidery Work: Heavy floral maggam work with antique gold zardozi wires and emerald hanging beads.\n• Fabric \u0026 Lining: Pure bridal silk with comfortable padded cups and soft lining.\n• Stitching \u0026 Fit: Master bridal fit designed for South Indian wedding muhurtham.",
        "starting_price":  4800,
        "main_image_url":  "assets/images/blouse_bridal_red_heavy_sleeve.webp",
        "tags":  [
                     "Bridal Blouse \u0026 Maggam Work",
                     "Cutwork",
                     "Maggam Work",
                     "Keyhole Back"
                 ],
        "images":  [
                       {
                           "id":  "main",
                           "image_url":  "assets/images/blouse_bridal_red_maggam_back.webp"
                       }
                   ],
        "instagram_url":  "",
        "is_published":  true,
        "updated_at":  "2026-11-03T06:25:41.245Z"
    },
    {
        "id":  "prod-real-bottle-green-zigzag",
        "is_featured":  true,
        "title":  "Bottle Green Keyhole Back Blouse Design with Zigzag Aari Work",
        "slug":  "bottle-green-keyhole-back-blouse-design-with-zigzag-aari-work",
        "description":  "• Design Style: Bottle green raw silk blouse with sheer net back neck and teardrop keyhole cut.\n• Embroidery Work: Zigzag embroidered aari threadwork with red flower rosettes and hanging beads.\n• Fabric \u0026 Lining: Rich raw silk with pure cotton lining.\n• Stitching \u0026 Fit: Custom tailored with built-in pads and extra seam margins.",
        "starting_price":  3600,
        "main_image_url":  "assets/images/blouse_bottle_green_zigzag_sleeve.webp",
        "tags":  [
                     "Hand Embroidered Blouses",
                     "Keyhole Back",
                     "Aari Work",
                     "Sheer / Net Sleeve"
                 ],
        "images":  [
                       {
                           "id":  "main",
                           "image_url":  "assets/images/blouse_bottle_green_zigzag_net_back.webp"
                       }
                   ],
        "instagram_url":  "",
        "is_published":  true,
        "updated_at":  "2026-11-03T06:24:35.602Z"
    },
    {
        "id":  "prod-real-purple-contrast-net",
        "is_featured":  true,
        "title":  "Royal Purple Boat Neck Blouse Design with Sea Green Net Back",
        "slug":  "royal-purple-boat-neck-blouse-design-with-sea-green-net-back",
        "description":  "• Design Style: Royal purple silk blouse with front boat neck and contrast sea-green net back.\n• Embroidery Work: Delicate gold aari butti work with dual-tone green zardozi border.\n• Fabric \u0026 Lining: Pure silk fabric with soft cotton lining.\n• Stitching \u0026 Fit: Tailored elbow sleeves with comfortable fit and alteration margins.",
        "starting_price":  3400,
        "main_image_url":  "assets/images/blouse_royal_purple_floral_sleeve.webp",
        "tags":  [
                     "Hand Embroidered Blouses",
                     "Boat Neck",
                     "Aari Work",
                     "Elbow Length Sleeve"
                 ],
        "images":  [
                       {
                           "id":  "main",
                           "image_url":  "assets/images/blouse_royal_purple_illusion_net_back.webp"
                       }
                   ],
        "instagram_url":  "",
        "is_published":  true,
        "updated_at":  "2026-11-03T15:00:51.632Z"
    },
    {
        "id":  "prod-real-rani-pink-tissue",
        "title":  "Rani Pink Cutwork Blouse Design with Scalloped Net Sleeves",
        "slug":  "rani-pink-cutwork-blouse-design-with-scalloped-net-sleeves",
        "description":  "• Design Style: Shimmer Rani pink tissue silk blouse with scalloped cutwork net sleeves.\n• Embroidery Work: Handcrafted floral zardozi wire borders with fine bead sprinkles on sheer back.\n• Fabric \u0026 Lining: Shimmer tissue silk with pure cotton lining.\n• Stitching \u0026 Fit: Built-in padded cups and side margins for easy alterations.",
        "starting_price":  3400,
        "main_image_url":  "assets/images/blouse_rani_pink_sleeve.webp",
        "tags":  [
                     "Hand Embroidered Blouses",
                     "Cutwork",
                     "Sheer / Net Sleeve",
                     "Aari Work"
                 ],
        "images":  [
                       {
                           "id":  "main",
                           "image_url":  "assets/images/blouse_rani_pink_flatlay.webp"
                       },
                       {
                           "id":  "sub-rp-3",
                           "image_url":  "assets/images/blouse_rani_pink_neckline.webp"
                       }
                   ],
        "instagram_url":  "",
        "is_published":  true,
        "is_featured":  true,
        "updated_at":  "2026-11-03T15:18:07.497Z"
    },
    {
        "id":  "prod-real-peacock-green-v-neck",
        "title":  "Peacock Green V-Neck Blouse Design with Floral Aari Work",
        "slug":  "peacock-green-v-neck-blouse-design-with-floral-aari-work",
        "description":  "• Design Style: Peacock green silk blouse featuring a stylish deep V-neck and contrast yellow net back.\n• Embroidery Work: Hand-embroidered floral aari borders with gold beads and matching sleeve cuffs.\n• Fabric \u0026 Lining: Pure silk with breathable cotton inner lining.\n• Stitching \u0026 Fit: Built-in padded cups and custom boutique trial fitting guarantee.",
        "starting_price":  3200,
        "main_image_url":  "assets/images/blouse_peacock_green_sleeve_detail.webp",
        "tags":  [
                     "Bridal Blouse \u0026 Maggam Work",
                     "V-Neck",
                     "Aari Work",
                     "Elbow Length Sleeve",
                     "Zardozi Work"
                 ],
        "images":  [
                       {
                           "id":  "main",
                           "image_url":  "assets/images/blouse_peacock_green_v_neck_back.webp"
                       },
                       {
                           "id":  "sub-pg-3",
                           "image_url":  "assets/images/blouse_peacock_green_front_neck.webp"
                       }
                   ],
        "instagram_url":  "",
        "is_published":  true,
        "is_featured":  false,
        "updated_at":  "2026-11-03T07:43:25.434Z"
    }
];


// Universal Product Text Sanitizer (cleans HTML entities, removes &; symbol artifacts, normalizes punctuation)
function sanitizeProductText(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    // Decode Hexadecimal HTML entities (e.g. &#x1F470;)
    .replace(/&#x([0-9a-fA-F]+);/g, function(_, hex) {
      try {
        var code = parseInt(hex, 16);
        if (code > 0 && code <= 0x10FFFF) return String.fromCodePoint(code);
      } catch (e) {}
      return ' ';
    })
    // Decode Decimal HTML entities (e.g. &#128112;)
    .replace(/&#([0-9]+);/g, function(_, dec) {
      try {
        var code = parseInt(dec, 10);
        if (code > 0 && code <= 0x10FFFF) return String.fromCodePoint(code);
      } catch (e) {}
      return ' ';
    })
    // Decode standard named entities
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    // Permanently eliminate broken entity remnants (&; or &;&;&;)
    .replace(/(?:&;)+/g, ' ')
    .replace(/&[a-zA-Z0-9#_]+;/g, ' ')
    // Fix spacing before punctuation marks (e.g. "big day. &;&; Call" -> "big day. Call")
    .replace(/\s+([.,!?:])/g, '$1')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

// Helper to get all items merging local storage additions with master catalog
function getUnifiedCatalog() {
  let customItems = [];
  try {
    customItems = JSON.parse(localStorage.getItem('custom_showcase_items') || '[]');
  } catch (e) {}

  // Merge dynamic items loaded from /api/catalog into custom items list
  if (typeof window !== 'undefined' && Array.isArray(window.LIVE_SERVER_CATALOG) && window.LIVE_SERVER_CATALOG.length > 0) {
    const knownIds = new Set(customItems.map(c => String(c.id)));
    for (const sItem of window.LIVE_SERVER_CATALOG) {
      if (sItem && sItem.id && !knownIds.has(String(sItem.id))) {
        customItems.push(sItem);
        knownIds.add(String(sItem.id));
      }
    }
  }

  let deletedIds = new Set();
  try {
    const rawDeleted = JSON.parse(localStorage.getItem('deleted_showcase_ids') || '[]');
    deletedIds = new Set(rawDeleted.map(String));
  } catch (e) {}

  let modifiedCustom = false;
  const activeCustom = customItems.filter(c => !deletedIds.has(String(c.id))).map(item => {
    let cleanDesc = item.description || '';
    let cleanTitle = item.title || '';
    let isFeatured = item.is_featured;
    let changed = false;

    // 1. Strip Instagram scraper prefix junk (e.g. '6 likes, 0 comments - sreedesigner_ on November 11, 2026: "')
    if (cleanDesc && /^\d+[\d,]*\s+likes?/i.test(cleanDesc)) {
      cleanDesc = cleanDesc.replace(/^\d+[\d,]*\s+likes?,\s*\d+[\d,]*\s+comments?\s*-\s*[^\n:]+:\s*["“]?/i, '');
      cleanDesc = cleanDesc.replace(/["”]?\s*$/, '').trim();
      changed = true;
    }

    // 2. Resolve title mismatch (e.g. 'Bridal Red' mistakenly assigned to Pastel Green blouse)
    const isGreenProduct = String(item.id) === 'prod-1794670454679' ||
                          (cleanDesc && /pastel green|pistachio|pista/i.test(cleanDesc)) ||
                          (item.main_image_url && /green/i.test(item.main_image_url));

    if (isGreenProduct && /bridal red|red blouse/i.test(cleanTitle)) {
      cleanTitle = 'Pastel Green Aari Work Blouse with Brocade Sleeves & Tie-Up Back';
      changed = true;
    }

    // 3. Resolve duplicate on homepage (keep prod-1793719000000 as the featured pastel green blouse)
    if (String(item.id) === 'prod-1794670454679' && isFeatured) {
      isFeatured = false;
      changed = true;
    }

    // 4. Sanitize entities & remove any '&;' symbol wreckage
    if (cleanDesc && (cleanDesc.includes('&;') || /&#[x0-9]/i.test(cleanDesc))) {
      cleanDesc = sanitizeProductText(cleanDesc);
      changed = true;
    }
    if (cleanTitle && (cleanTitle.includes('&;') || /&#[x0-9]/i.test(cleanTitle))) {
      cleanTitle = sanitizeProductText(cleanTitle);
      changed = true;
    }

    if (changed) {
      modifiedCustom = true;
      return Object.assign({}, item, {
        description: cleanDesc,
        title: cleanTitle,
        is_featured: isFeatured
      });
    }
    return item;
  });

  // Self-heal localStorage so old corrupted descriptions, mismatched titles, and duplicates are permanently repaired
  if (modifiedCustom) {
    try {
      localStorage.setItem('custom_showcase_items', JSON.stringify(activeCustom));
    } catch (e) {}
  }

  const customIds = new Set(activeCustom.map(c => String(c.id)));
  // Filter out any default items that are replaced by custom items OR were deleted
  const nonReplacedDefaults = MASTER_CATALOG.filter(d => !customIds.has(String(d.id)) && !deletedIds.has(String(d.id))).map(item => {
    if (item.description && item.description.includes('&;')) {
      return Object.assign({}, item, { description: sanitizeProductText(item.description) });
    }
    return item;
  });

  return [...activeCustom, ...nonReplacedDefaults];
}

if (typeof window !== 'undefined') {
  window.sanitizeProductText = sanitizeProductText;
  window.MASTER_CATALOG = MASTER_CATALOG;
  window.getUnifiedCatalog = getUnifiedCatalog;
}


// â”€â”€â”€ SHOWCASE SECTIONS DEFINITIONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const SHOWCASE_SECTIONS = [
  {
    id: 'hand-embroidery',
    title: 'Hand Embroidered & Bridal Maggam Blouses',
    icon: 'ðŸª¡',
    description: 'Bespoke hand-sewn metallic wires, cut beads, zardozi & kundan stones.',
    catParam: 'Hand%20Embroidered%20Blouses',
    tags: ['Hand Embroidered Blouses', 'Bridal Blouse & Maggam Work', 'Zardozi Work', 'Bridal Work']
  },
  {
    id: 'machine-embroidery',
    title: 'Precision Machine Embroidered Blouses',
    icon: 'âš™ï¸',
    description: 'High-density computerized floral & geometric repeats with 48-hour express delivery.',
    catParam: 'Machine%20Embroidered%20Blouse',
    tags: ['Machine Embroidered Blouse']
  },
  {
    id: 'lehengas',
    title: 'Bridal Lehengas & Festive Couture',
    icon: 'ðŸ‘—',
    description: 'Double-flare festive skirts, waist canvas structuring, and sweetheart crop tops.',
    catParam: 'Lehengas%20%26%20Festive%20Couture',
    tags: ['Lehengas & Festive Couture', 'Frocks & Gowns']
  },
  {
    id: 'salwar',
    title: 'Kurtis, Salwar & Chudidhar',
    icon: 'ðŸŒ¸',
    description: 'Comfort-fit daily & partywear salwar suit stitching, boat-neck tops & pants.',
    catParam: 'Kurtis%20%26%20Chudidhar',
    tags: ['Kurtis & Chudidhar']
  }
];

function getProductSectionId(item) {
  if (!item || !item.tags) return 'hand-embroidery';
  const tags = Array.isArray(item.tags) ? item.tags : [item.tags];
  const tagStr = tags.join(' ').toLowerCase();

  if (tagStr.includes('machine')) return 'machine-embroidery';
  if (tagStr.includes('lehenga') || tagStr.includes('frock') || tagStr.includes('gown')) return 'lehengas';
  if (tagStr.includes('kurti') || tagStr.includes('salwar') || tagStr.includes('chudidhar')) return 'salwar';
  return 'hand-embroidery';
}

function getFeaturedOverrides() {
  try {
    return JSON.parse(localStorage.getItem('sree_featured_products') || '{}');
  } catch(e) {
    return {};
  }
}

function isItemFeatured(item) {
  if (!item) return false;
  const overrides = getFeaturedOverrides();
  if (typeof overrides[item.id] !== 'undefined') {
    return !!overrides[item.id];
  }
  return !!item.is_featured;
}

function toggleFeaturedItem(id) {
  const allItems = getUnifiedCatalog();
  const item = allItems.find(i => String(i.id) === String(id));
  if (!item) return { success: false, message: 'Item not found' };

  const overrides = getFeaturedOverrides();
  const currentlyFeatured = isItemFeatured(item);
  const newStatus = !currentlyFeatured;

  overrides[id] = newStatus;
  item.is_featured = newStatus;

  try {
    localStorage.setItem('sree_featured_products', JSON.stringify(overrides));
  } catch(e) {}

  return { success: true, is_featured: newStatus, item: item };
}

function getFeaturedProductsForSection(sectionId) {
  const allItems = getUnifiedCatalog();
  const sectionItems = allItems.filter(i => getProductSectionId(i) === sectionId);
  const featured = sectionItems.filter(i => isItemFeatured(i));
  if (featured.length >= 3) return featured.slice(0, 3);
  // If fewer than 3 are explicitly marked, backfill with top section items
  const nonFeatured = sectionItems.filter(i => !isItemFeatured(i));
  return [...featured, ...nonFeatured].slice(0, 3);
}

function getFeaturedMainPageProducts(limit = 6) {
  const allItems = getUnifiedCatalog();
  let featured = allItems.filter(i => isItemFeatured(i));

  // Check if custom user-defined display order exists in localStorage
  if (typeof localStorage !== 'undefined') {
    try {
      const savedOrder = JSON.parse(localStorage.getItem('sree_featured_order') || '[]');
      if (Array.isArray(savedOrder) && savedOrder.length > 0) {
        featured.sort((a, b) => {
          const idxA = savedOrder.indexOf(String(a.id));
          const idxB = savedOrder.indexOf(String(b.id));
          if (idxA !== -1 && idxB !== -1) return idxA - idxB;
          if (idxA !== -1) return -1;
          if (idxB !== -1) return 1;
          return 0;
        });
      }
    } catch (e) {}
  }

  if (featured.length >= limit) return featured.slice(0, limit);
  const nonFeatured = allItems.filter(i => !isItemFeatured(i));
  return [...featured, ...nonFeatured].slice(0, limit);
}

async function syncUnifiedCatalogFromCloud() {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return [];
  try {
    const res = await fetch('/api/catalog');
    if (!res.ok) return [];
    const data = await res.json();
    if (data && data.success && Array.isArray(data.items) && data.items.length > 0) {
      window.LIVE_SERVER_CATALOG = data.items;
      return data.items;
    }
  } catch (e) {
    console.warn('Catalog live sync note:', e.message);
  }
  return [];
}

if (typeof window !== 'undefined') {
  window.MASTER_CATALOG = MASTER_CATALOG;
  window.MASTER_TAG_CONFIG = MASTER_TAG_CONFIG;
  window.getActiveTagConfig = getActiveTagConfig;
  window.saveActiveTagConfig = saveActiveTagConfig;
  window.SHOWCASE_SECTIONS = SHOWCASE_SECTIONS;
  window.getUnifiedCatalog = getUnifiedCatalog;
  window.getProductSectionId = getProductSectionId;
  window.isItemFeatured = isItemFeatured;
  window.toggleFeaturedItem = toggleFeaturedItem;
  window.getFeaturedProductsForSection = getFeaturedProductsForSection;
  window.getFeaturedMainPageProducts = getFeaturedMainPageProducts;
  window.syncUnifiedCatalogFromCloud = syncUnifiedCatalogFromCloud;
  window.getActiveTrendingCuts = getActiveTrendingCuts;
  window.saveActiveTrendingCuts = saveActiveTrendingCuts;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    MASTER_CATALOG,
    MASTER_TAG_CONFIG,
    getActiveTagConfig,
    saveActiveTagConfig,
    SHOWCASE_SECTIONS,
    getUnifiedCatalog,
    getProductSectionId,
    isItemFeatured,
    toggleFeaturedItem,
    getFeaturedProductsForSection,
    getFeaturedMainPageProducts,
    syncUnifiedCatalogFromCloud,
    getActiveTrendingCuts,
    saveActiveTrendingCuts
  };
}
