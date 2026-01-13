// 1. Oto Yemek Yeme
bot.on('health', () => {
  if (bot.food < 15) {
    const food = bot.inventory.items().find(item => item.name.includes('cooked') || item.name.includes('apple'));
    if (food) bot.eat(food);
  }
});

// 2. Elması Bul ve KAZ
async function elmasKaz() {
  const mcData = require('minecraft-data')(bot.version);
  const block = bot.findBlock({
    matching: [mcData.blocksByName.diamond_ore.id, mcData.blocksByName.deepslate_diamond_ore.id],
    maxDistance: 32
  });

  if (block) {
    const goal = new goals.GoalBlock(block.position.x, block.position.y, block.position.z);
    await bot.pathfinder.setGoal(goal);
    
    // Yanına gelince kaz
    const tool = bot.pathfinder.bestHarvestTool(block);
    if (tool) await bot.equip(tool, 'hand');
    await bot.dig(block);
    bot.chat('Elması kazdım! 😎');
  }
}

// 3. Envanteri Web'e Gönder
setInterval(() => {
  const items = bot.inventory.items().map(i => `${i.name} (${i.count})`);
  io.emit('envanter_guncelle', items);
}, 3000);

// Socket.io Komut Dinleyicileri
socket.on('komut', (data) => {
  if (data.tip === 'mesaj_at') bot.chat(data.val);
  if (data.tip === 'elmas_kaz') elmasKaz();
});
