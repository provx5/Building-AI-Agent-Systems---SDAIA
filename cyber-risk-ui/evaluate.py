import json
import re
from collections import Counter


CHUNKS = [
    {"ref": "P03.1", "text": "Prompt Injection. Validate user input and prevent instructions from overriding system policy."},
    {"ref": "P03.2", "text": "Data Leakage. Restrict sensitive context and audit model outputs before release."},
    {"ref": "P03.3", "text": "Mitigation Review. High-risk findings require mitigation approval within 14 days."},
    {"ref": "P03.4", "text": "حقن الأوامر. تحقق من إدخال المستخدم ومنع تعليمات التنفيذ من تجاوز سياسات النظام."},
    {"ref": "P03.5", "text": "تسريب البيانات. قيّد السياق الحساس راقب مخرجات النموذج قبل النشر."},
]

QUESTIONS = [
    {"question": "How should prompt injection be prevented?", "source": "P03.1"},
    {"question": "How do we stop sensitive data from leaking?", "source": "P03.2"},
    {"question": "How quickly should high-risk mitigations be reviewed?", "source": "P03.3"},
    {"question": "كيف أمنع حقن الأوامر؟", "source": "P03.4"},
    {"question": "كيف نحمي البيانات الحساسة من التسريب؟", "source": "P03.5"},
]


def tokens(text):
    return [token for token in re.findall(r"[\wء-ي]+", text.lower()) if len(token) > 1]


def keyword_search(question, k):
    query_tokens = set(tokens(question))
    scored = []
    for chunk in CHUNKS:
        counts = Counter(tokens(chunk["text"]))
        score = sum(1 + counts[token] for token in query_tokens if token in counts)
        scored.append((float(score), chunk))
    return sorted(scored, key=lambda item: item[0], reverse=True)[:k]


def evaluate():
    hits = {1: 0, 3: 0, 5: 0}
    reciprocal_rank = 0.0

    for item in QUESTIONS:
        ranked = [chunk["ref"] for _, chunk in keyword_search(item["question"], 5)]
        rank = ranked.index(item["source"]) + 1
        reciprocal_rank += 1 / rank
        for k in hits:
            hits[k] += rank <= k

    count = len(QUESTIONS)
    return {
        "questions": count,
        "method": "keyword",
        "Hit@1": round(hits[1] / count, 2),
        "Hit@3": round(hits[3] / count, 2),
        "Hit@5": round(hits[5] / count, 2),
        "MRR": round(reciprocal_rank / count, 2),
    }


if __name__ == "__main__":
    print(json.dumps(evaluate(), ensure_ascii=False))
