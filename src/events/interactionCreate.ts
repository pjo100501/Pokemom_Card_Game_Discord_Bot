import { Interaction } from 'discord.js';

export const handleInteraction = async (interaction: Interaction) => {
    if (!interaction.isChatInputCommand()) return;

    const { commandName } = interaction;

    // 명령어 라우팅 처리 (예시)
    if (commandName === 'spawn') {
        // ❌ 여기서 직접 DB를 호출하거나 복잡한 확률 계산을 하지 않음
        // ✅ Service 레이어에 요청을 위임함
        // await SpawnService.forceSpawn(interaction.channelId);

        await interaction.reply({ content: '포켓몬 스폰 커맨드가 실행되었습니다.', ephemeral: true });
    }
};