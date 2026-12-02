const products = [
    // ==========================================
    // 1. LIP GLOSS (12 Products) - IDs: 1 to 12
    // ==========================================
    { id: 1, name: "Rose Petal Gloss", category: "Lip Gloss", price: 1850, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=500&auto=format&fit=crop" },
    { id: 2, name: "Diamond Shine Gloss", category: "Lip Gloss", price: 2200, image: "images/diamondshinegloss.jpg" },
    { id: 3, name: "Peach Nectar Lip Tint", category: "Lip Gloss", price: 1950, image: "images/peachnectarliptint.jpg" },
    { id: 4, name: "Plumping Gloss - Pink", category: "Lip Gloss", price: 2500, image: "images/plumpingglowpink.jpg" },
    { id: 5, name: "Glass Lip Oil", category: "Lip Gloss", price: 1500, image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=500&auto=format&fit=crop" },
    { id: 6, name: "Berry Kiss Gloss", category: "Lip Gloss", price: 1750, image: "images/berrykissglow.jpg" },
    { id: 7, name: "Clear Shine Gloss", category: "Lip Gloss", price: 1500, image: "images/clearshinegloss.jpg" },
    { id: 8, name: "Vanilla Shimmer Gloss", category: "Lip Gloss", price: 1600, image: "images/vanillashimmergloss.jpg" },
    { id: 9, name: "Nude Glow Gloss", category: "Lip Gloss", price: 1200, image: "images/nudeglowgloss.jpg" },
    { id: 10, name: "Cherry Blossom Gloss", category: "Lip Gloss", price: 999, image: "images/cherryblossomgloss.jpg" },
    { id: 11, name: "Fruit Punch Lip Tint", category: "Lip Gloss", price: 1100, image: "images/fruitpunchliptint.jpg" },
    { id: 12, name: "Midnight Gloss", category: "Lip Gloss", price: 1150, image: "images/midnightgloss.jpg" },

    // ==========================================
    // 2. HIGHLIGHTER (12 Products) - IDs: 13 to 24
    // ==========================================
    { id: 13, name: "Glow Goddess Highlighter", category: "Highlighter", price: 2500, image: "images/glowgoddesshighlighter.jpg" },
    { id: 14, name: "Liquid Glow Drops", category: "Highlighter", price: 2800, image: "images/liquidglowdrophighlighter.jpg" },
    { id: 15, name: "Champagne Pop Shimmer", category: "Highlighter", price: 2350, image: "images/champagnepophighlighter.jpg" },
    { id: 16, name: "Rose Gold Stick", category: "Highlighter", price: 2100, image: "images/rosegoldstickhighlighter.jpg" },
    { id: 17, name: "Pearl Glow Powder", category: "Highlighter", price: 1250, image: "images/pearlglowpowderhighlighter.jpg" },
    { id: 18, name: "Baked Illuminator", category: "Highlighter", price: 1360, image: "images/bakedilluminatorhighlighter.jpg" },
    { id: 19, name: "Sun-Kissed Glow Kit", category: "Highlighter", price: 1700, image: "images/sunkissedglowkithighlighter.jpg" },
    { id: 20, name: "Strobe Cream", category: "Highlighter", price: 1650, image: "images/strobrcreamhighlighter.jpg" },
    { id: 21, name: "Dewy Finish Balm", category: "Highlighter", price: 1400, image: "images/dewyfinishbalmhighlighter.jpg" },
    { id: 22, name: "Icy Glow Palette", category: "Highlighter", price: 2300, image: "images/icyglowpalattehighlighter.jpg" },
    { id: 23, name: "Golden Hour Highlighter", category: "Highlighter", price: 1950, image: "images/goldenhourhighlighter.jpg" },
    { id: 24, name: "Soft Focus Powder", category: "Highlighter", price: 1235, image: "images/softfocuspowderhighlighter.jpg" },

    // ==========================================
    // 3. FACE SERUM (12 Products) - IDs: 25 to 36
    // ==========================================
    { id: 25, name: "Vitamin C Brightening Serum", category: "Face Serum", price: 2000, image: "images/vitaminbbrighteningserum.jpg" },
    { id: 26, name: "Hyaluronic Acid Hydration", category: "Face Serum", price: 3800, image: "images/hyaluronicacidhydrationserum.jpg" },
    { id: 27, name: "Niacinamide Pore Refiner", category: "Face Serum", price: 3200, image: "images/niacinamideporerefiner.jpg" },
    { id: 28, name: "Rosehip Glow Oil Serum", category: "Face Serum", price: 4200, image: "images/rosehipglowoilserum.jpg" },
    { id: 29, name: "Retinol Anti-Aging Serum", category: "Face Serum", price: 5800, image: "images/retinolantiagingserum.jpg" },
    { id: 30, name: "Salicylic Acid Acne Serum", category: "Face Serum", price: 3500, image: "images/salicylicacidacneserum.jpg" },
    { id: 31, name: "Peptide Firming Serum", category: "Face Serum", price: 3300, image: "images/peptidefirmingserum.jpg" },
    { id: 32, name: "Aloe Vera Calming Serum", category: "Face Serum", price: 2800, image: "images/aleoveracalmingserum.jpg" },
    { id: 33, name: "Green Tea Antioxidant Serum", category: "Face Serum", price: 3900, image: "images/greenteaantioxidantserum.jpg" },
    { id: 34, name: "Ceramide Repair Serum", category: "Face Serum", price: 4800, image: "images/ceramiderepairserum.jpg" },
    { id: 35, name: "Vitamin E Glow Serum", category: "Face Serum", price: 3100, image: "images/vitamineglowserum.jpg" },
    { id: 36, name: "AHA/BHA Exfoliating Serum", category: "Face Serum", price: 5200, image: "images/ahabhaexfoliotingserum.jpg" },

    // ==========================================
    // 4. PRIMER (12 Products) - IDs: 37 to 48
    // ==========================================
    { id: 37, name: "Hydrating Rose Primer", category: "Primer", price: 1100, image: "images/hydratingroseprimer.jpg" },
    { id: 38, name: "Poreless Matte Base", category: "Primer", price: 1360, image: "images/porelessmattebaseprimer.jpg" },
    { id: 39, name: "Illuminating Glow Primer", category: "Primer", price: 989, image: "images/illuminatingglowprimer.jpg" },
    { id: 40, name: "Blurring Skin Perfecter", category: "Primer", price: 1050, image: "images/blurringskinperfecterprimer.jpg" },
    { id: 41, name: "Gripping Makeup Primer", category: "Primer", price: 2222, image: "images/grippingmakeupprimer.jpg" },
    { id: 42, name: "Color Correcting Green", category: "Primer", price: 2345, image: "images/colorcorrectinggreenprimer.jpg" },
    { id: 43, name: "Color Correcting Peach", category: "Primer", price: 1670, image: "images/colorcorrectingpeachprimer.jpg" },
    { id: 44, name: "SPF 50 Glow Primer", category: "Primer", price: 1700, image: "images/SPF50glossprimer.jpg" },
    { id: 45, name: "Vitamin C Brightening Base", category: "Primer", price: 3000, image: "images/vitamincbrighteningbaseprimer.jpg" },
    { id: 46, name: "Jelly Gel Primer", category: "Primer", price: 2800, image: "images/jellygelprimer.jpg" },
    { id: 47, name: "Stick Primer", category: "Primer", price: 2500, image: "images/stickprimer.jpg" },
    { id: 48, name: "Rose Water Setting Primer", category: "Primer", price: 3100, image: "images/rosewatersettingprimer.jpg" },

    // ==========================================
    // 5. BLUSH (12 Products) - IDs: 49 to 60
    // ==========================================
    { id: 49, name: "Powder Blush - Peachy", category: "Blush", price: 500, image: "images/powderblushpeachy.jpg" },
    { id: 50, name: "Cream Blush - Rosy", category: "Blush", price: 1000, image: "images/creamblushrosy.jpg" },
    { id: 51, name: "Liquid Blush - Berry", category: "Blush", price: 1100, image: "images/liquidblushberry.jpg" },
    { id: 52, name: "Satin Blush - Soft Pink", category: "Blush", price: 890, image: "images/satinblushsoftpink.jpg" },
    { id: 53, name: "Matte Blush - Coral", category: "Blush", price: 400, image: "images/matteblushcoral.jpg" },
    { id: 55, name: "Baked Blush - Rose Gold", category: "Blush", price: 500, image: "images/bakedblushrosegold.jpg" },
    { id: 56, name: "Cheek Tint - Sunset", category: "Blush", price: 905, image: "images/cheektintsunsetblush.jpg" },
    { id: 57, name: "Blush Palette - 4 Shades", category: "Blush", price: 700, image: "images/blushpallate4shades.jpg" },
    { id: 58, name: "Airbrush Blurring Blush", category: "Blush", price: 300, image: "images/airbrushblurringblush.jpg" },
    { id: 59, name: "Dewy Finish Blush", category: "Blush", price: 450, image: "images/dewyfinishblush.jpg" },
    { id: 60, name: "Shimmer Blush - Diamond", category: "Blush", price: 290, image: "images/shimmerblushdiamond.jpg" },

    // ==========================================
    // 6. SETTING SPRAY (12 Products) - IDs: 61 to 72
    // ==========================================
    { id: 61, name: "Matte Finish Setting Spray", category: "Setting Spray", price: 2800, image: "images/mattefinishsettingspray.jpg" },
    { id: 62, name: "Dewy Glow Setting Mist", category: "Setting Spray", price: 3000, image: "images/dewyglowsettingmist.jpg" },
    { id: 63, name: "Long-Lasting Lock Spray", category: "Setting Spray", price: 3500, image: "images/longlastinglockspray.jpg" },
    { id: 64, name: "Rose Water Refreshing Mist", category: "Setting Spray", price: 2200, image: "images/rosewaterrefreshingmist.jpg" },
    { id: 65, name: "Hydrating Setting Spray", category: "Setting Spray", price: 2600, image: "images/hydratingsettingspray.jpg" },
    { id: 66, name: "Oil Control Setting Spray", category: "Setting Spray", price: 3200, image: "images/oilcontrolsettingspray.jpg" },
    { id: 67, name: "Illuminating Setting Spray", category: "Setting Spray", price: 3400, image: "images/illuminatingsettingspray.jpg" },
    { id: 68, name: "Aloe Vera Soothing Mist", category: "Setting Spray", price: 2000, image: "images/aleoverasoothingmist.jpg" },
    { id: 69, name: "SPF Setting Spray", category: "Setting Spray", price: 3800, image: "images/spfsettingspray.jpg" },
    { id: 70, name: "Bridal Setting Spray", category: "Setting Spray", price: 4500, image: "images/bridalsettingspray.jpg" },
    { id: 71, name: "Vitamin C Glow Mist", category: "Setting Spray", price: 3100, image: "images/vitamincglowmist.jpg" },
    { id: 72, name: "Mini Travel Setting Spray", category: "Setting Spray", price: 1500, image: "images/minitravelettingspray.jpg" },

    // ==========================================
    // 7. FACE OIL (12 Products) - IDs: 73 to 84
    // ==========================================
    { id: 73, name: "100% Pure Rosehip Oil", category: "Face Oil", price: 2500, image: "images/roseshipfaceoil.jpg" },
    { id: 74, name: "Argan Glow Face Oil", category: "Face Oil", price: 3200, image: "images/arganglowfaceoil.jpg" },
    { id: 75, name: "Vitamin E Night Oil", category: "Face Oil", price: 2800, image: "images/vitaminenightoil.jpg" },
    { id: 76, name: "Tea Tree Clarifying Oil", category: "Face Oil", price: 2100, image: "images/teatreeclarifyingoil.jpg" },
    { id: 77, name: "Jojoba Balancing Oil", category: "Face Oil", price: 2400, image: "images/jojobabalancingoil.jpg" },
    { id: 78, name: "Squalane Hydrating Oil", category: "Face Oil", price: 3500, image: "images/squalancehydradingoil.jpg" },
    { id: 79, name: "Marula Anti-Aging Oil", category: "Face Oil", price: 4800, image: "images/marulaantiagingoil.jpg" },
    { id: 80, name: "Sweet Almond Cleansing Oil", category: "Face Oil", price: 2200, image: "images/sweetalmondcleansingoil.jpg" },
    { id: 81, name: "Lavender Calming Oil", category: "Face Oil", price: 2600, image: "images/lavendercalmingoil.jpg" },
    { id: 82, name: "Carrot Seed Brightening Oil", category: "Face Oil", price: 3100, image: "images/carrotseedbrighteningoil.jpg" },
    { id: 83, name: "Overnight Repair Face Oil", category: "Face Oil", price: 4200, image: "images/overnightrepairfaceoil.jpg" },
    { id: 84, name: "Glow Drops Mixing Oil", category: "Face Oil", price: 2900, image: "images/glowdropsmixingoil.jpg" },

    // ==========================================
    // 8. EYESHADOWS (12 Products) - IDs: 85 to 96
    // ==========================================
    { id: 85, name: "Nude Matte Palette - 9 Shades", category: "Eyeshadows", price: 4500, image: "images/nudemattepalette9shades.jpg" },
    { id: 86, name: "Rose Gold Shimmer Palette", category: "Eyeshadows", price: 5200, image: "images/rosegoldshimmerpalette.jpg" },
    { id: 87, name: "Liquid Glitter Eyeshadow - Pink", category: "Eyeshadows", price: 1800, image: "images/liquidglittereyeshadowpink.jpg" },
    { id: 88, name: "Single Matte Eyeshadow - Taupe", category: "Eyeshadows", price: 1500, image: "images/singlemattetaupeeyeshadow.jpg" },
    { id: 89, name: "Bronze Goddess Palette", category: "Eyeshadows", price: 5800, image: "images/bronzegoddesspalette.jpg" },
    { id: 90, name: "Cream Eyeshadow Stick - Pearl", category: "Eyeshadows", price: 2200, image: "images/creameyeshadowstickperal.jpg" },
    { id: 91, name: "Smokey Eye Quad", category: "Eyeshadows", price: 3800, image: "images/smokyeyequadeyeshadow.jpg" },
    { id: 92, name: "Pastel Dream Palette", category: "Eyeshadows", price: 4200, image: "images/pasteldreampalatte.jpg" },
    { id: 93, name: "Metallic Foil Eyeshadow", category: "Eyeshadows", price: 2000, image: "images/metalicfoileyeshadowpalatte.jpg" },
    { id: 94, name: "Everyday Neutral Palette", category: "Eyeshadows", price: 4800, image: "images/everydayneutralpalatte.jpg" },
    { id: 95, name: "Pink Berry Eyeshadow Trio", category: "Eyeshadows", price: 3200, image: "images/pinkberryeyeshadowtrio.jpg" },
    { id: 96, name: "Glitter Glue & Pigment Set", category: "Eyeshadows", price: 3500, image: "images/glitterglue&pigmentset.jpg" },

    // ==========================================
    // 9. LIPSTICKS (12 Products) - IDs: 97 to 108
    // ==========================================
    { id: 97, name: "Matte Liquid Lipstick - Rose", category: "Lipsticks", price: 2200, image: "images/matteliquidlipstickrose.jpg" },
    { id: 98, name: "Cream Bullet Lipstick - Nude", category: "Lipsticks", price: 2500, image: "images/creambulletlipsticknude.jpg" },
    { id: 99, name: "Velvet Matte Lipstick - Ruby", category: "Lipsticks", price: 2800, image: "images/velvetmattelipstickruby.jpg" },
    { id: 100, name: "Satin Lipstick - Peach", category: "Lipsticks", price: 2400, image: "images/satinlipstickpeach.jpg" },
    { id: 101, name: "Long-Wear Lipstick - Mocha", category: "Lipsticks", price: 2900, image: "images/longwearlipstickmocha.jpg" },
    { id: 102, name: "Sheer Shine Lipstick - Coral", category: "Lipsticks", price: 2100, image: "images/sheershinelipstickcoral.jpg" },
    { id: 103, name: "Matte Lip Crayon - Dusty Rose", category: "Lipsticks", price: 1800, image: "images/mattelipcrayondustyroselipstick.jpg" },
    { id: 104, name: "Liquid Suede Lipstick - Berry", category: "Lipsticks", price: 2600, image: "images/liquidsuedeberrylipstick.jpg" },
    { id: 105, name: "Metallic Lipstick - Rose Gold", category: "Lipsticks", price: 3200, image: "images/matteliquidlipstickrose.jpg" },
    { id: 106, name: "Classic Red Lipstick", category: "Lipsticks", price: 2500, image: "images/classicredlipstick.jpg" },
    { id: 108, name: "Lip Liner & Lipstick Duo", category: "Lipsticks", price: 3500, image: "images/liplinner&lipstickduo.jpg" },
    // ==========================================
    // 10. FOUNDATIONS (12 Products) - IDs: 109 to 120
    // ==========================================
    { id: 109, name: "Liquid Foundation - Medium", category: "Foundations", price: 4500, image: "images/liquidfoundationmedium.jpg" },
    { id: 110, name: "Powder Foundation - Light", category: "Foundations", price: 3800, image: "images/powderfoundationlight.jpg" },
    { id: 111, name: "BB Cream - Natural Glow", category: "Foundations", price: 3000, image: "images/bbcreamnaturalglowfoundation.jpg" },
    { id: 112, name: "Full Coverage Matte Foundation", category: "Foundations", price: 5200, image: "images/fullcoveragemattefoundation.jpg" },
    { id: 113, name: "Dewy Finish Serum Foundation", category: "Foundations", price: 5500, image: "images/dewyfinishserumfoundation.jpg" },
    { id: 114, name: "Stick Foundation - Tan", category: "Foundations", price: 3500, image: "images/stickfoundationtan.jpg" },
    { id: 115, name: "Hydrating Tinted Moisturizer", category: "Foundations", price: 2800, image: "images/hydratedtintedmoisturizerfoundation.jpg" },
    { id: 116, name: "Oil-Free Long Wear Foundation", category: "Foundations", price: 4800, image: "images/oilfreelongfoundation.jpg" },
    { id: 117, name: "Luminous Silk Foundation", category: "Foundations", price: 6200, image: "images/luminioussilkfoundation.jpg" },
    { id: 118, name: "Mineral Powder Foundation", category: "Foundations", price: 4000, image: "images/mineralpowderfoundation.jpg" },
    { id: 119, name: "SPF 30 Everyday Foundation", category: "Foundations", price: 4600, image: "images/spf30everydayfoundation.jpg" },
    { id: 120, name: "Airbrush Finish Foundation", category: "Foundations", price: 5800, image: "images/airbrushfinishfoundation.jpg" },

    // ==========================================
    // 11. CONCEALER (12 Products) - IDs: 121 to 132
    // ==========================================
    { id: 121, name: "Liquid Concealer - Fair", category: "Concealer", price: 2200, image: "images/liquidconcealerfair.jpg" },
    { id: 122, name: "Creamy Concealer Pot", category: "Concealer", price: 2500, image: "images/creamyconcealerpot.jpg" },
    { id: 123, name: "Brightening Under Eye Concealer", category: "Concealer", price: 2800, image: "images/brighteningundereyeconcealer.jpg" },
    { id: 124, name: "Full Coverage Concealer - Medium", category: "Concealer", price: 3000, image: "images/fullcoverageconcealermedium.jpg" },
    { id: 125, name: "Color Correcting Concealer - Peach", category: "Concealer", price: 2600, image: "images/colorcorrectingconcealerpeach.jpg"},
    { id: 126, name: "Color Correcting Concealer - Green", category: "Concealer", price: 2600, image: "images/colorcorrectingconcealergreen.jpg"},
    { id: 127, name: "Hydrating Concealer Stick", category: "Concealer", price: 2100, image: "images/hydratingconcealerstick.jpg" },
    { id: 128, name: "Matte Finish Concealer", category: "Concealer", price: 2400, image: "images/mattefinishconcealer.jpg" },
    { id: 129, name: "Concealer Palette - 5 Shades", category: "Concealer", price: 4200, image: "images/concealerpalatte5shades.jpg" },
    { id: 130, name: "Liquid Concealer - Deep", category: "Concealer", price: 2200, image: "images/liquidconcealerdeep.jpg" },
    { id: 131, name: "Brightening Concealer Pen", category: "Concealer", price: 1800, image: "images/brighteningconcealerpen.jpg" },
    { id: 132, name: "Waterproof Sweat-Proof Concealer", category: "Concealer", price: 3200, image: "images/waterproofsweatproofconclear.jpg" }
];

// Send products to Gloss & Glow backend
async function importProductsToDatabase() {
    try {
        const response = await fetch("http://127.0.0.1:5000/api/import-products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(products)
        });

        const result = await response.json();
        console.log(result);

    } catch (error) {
        console.error("Product import failed:", error);
    }
}

window.importProductsToDatabase = importProductsToDatabase;