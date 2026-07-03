def calculate_score(
    results
):
    if not results:
        return 0

    weights = [
        0.50,
        0.20,
        0.15,
        0.10,
        0.05
    ]

    total = 0

    for i, item in enumerate(results):

        if i >= len(weights):
            break

        total += (
            item["score"]
            * weights[i]
        )

    return total