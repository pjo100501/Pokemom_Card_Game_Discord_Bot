import { prisma } from '../database/prisma';
import { redis } from '../database/redis'; // (가정) Redis 설정 완료 후

export class SpawnService {
    /**
     * 유저의 채팅 횟수를 기반으로 포켓몬 스폰 여부를 결정하는 로직
     */
    static async handleChatSpawn(guildId: string, channelId: string): Promise<boolean> {
        // 1. Redis에서 해당 서버/채널의 스폰 쿨타임 또는 메시지 카운트 확인
        const countKey = `spawn_count:${guildId}:${channelId}`;
        const messageCount = await redis.incr(countKey);

        // 2. 일정 횟수 도달 시 스폰 로직 트리거
        if (messageCount >= 20) { // 예시 카운트
            await redis.del(countKey);
            return true; // 스폰 발생!
        }

        return false;
    }

    // 실제 포켓몬 데이터를 생성하고 DB에 임시 저장하는 로직 등이 추가될 예정
}