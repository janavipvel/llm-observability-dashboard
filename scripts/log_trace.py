import requests

DASHBOARD_URL = "http://localhost:3000/api/traces"

def log_trace(provider, model, prompt, response, prompt_tokens, completion_tokens, latency_ms, cost_usd, status="success", eval_score=95):
    payload = {
        "provider": provider,
        "model": model,
        "prompt": prompt,
        "response": response,
        "promptTokens": prompt_tokens,
        "completionTokens": completion_tokens,
        "latencyMs": latency_ms,
        "costUsd": cost_usd,
        "status": status,
        "evalScore": eval_score,
    }
    res = requests.post(DASHBOARD_URL, json=payload, timeout=5)
    return res.status_code, res.json()

if __name__ == "__main__":
    print(log_trace("Google", "gemini-2.5-flash", "Ping", "Pong", 8, 4, 290, 0.0001))