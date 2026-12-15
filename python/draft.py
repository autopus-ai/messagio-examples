"""Create a portable email design without addressing or sending a message."""
import json


def confirmation(topic: str) -> dict:
    if not topic.strip() or not topic.isprintable() or len(topic) > 100:
        raise ValueError("Use a short, single-line topic.")
    return {
        "format": "messagio.email.v1",
        "subject": f"{topic} 신청을 받았습니다",
        "document": {
            "version": 1,
            "lang": "ko",
            "sections": [{
                "blocks": [
                    {"type": "heading", "level": 1, "content": [{"text": f"{topic} 신청 감사합니다"}]},
                    {"type": "text", "content": [{"text": "담당자가 신청 내용을 확인하고 연락드리겠습니다."}]},
                    {"type": "footer", "platform_footer": True},
                ],
            }],
        },
    }


if __name__ == "__main__":
    print(json.dumps(confirmation("상담"), ensure_ascii=False, indent=2))
