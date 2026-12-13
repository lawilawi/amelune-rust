use laravel::head::{self, Head};
use laravel::inertia::{self, Page, props};

pub async fn show() -> Page {
    head::merge(
        Head::new()
            .exact_title("Amelune Coffee & Eatery — Your Everyday Escape")
            .description(
                "Your Everyday Escape. Specialty coffee, warm plates, and a calm corner at Amelune Coffee & Eatery.",
            ),
    );

    inertia::render(
        "Welcome",
        props! {
            brand => "AMELUNE",
            subtitle => "Coffee & Eatery",
            tagline => "Your Everyday Escape",
        },
    )
}
