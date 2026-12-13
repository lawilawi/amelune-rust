use laravel::testing::prelude::*;

#[laravel::test]
async fn the_welcome_page_renders_amelune_branding(app: Application) {
    let response = app.get("/").await;

    response.assert_ok();

    response
        .assert_head()
        .title("Amelune Coffee & Eatery — Your Everyday Escape")
        .meta("og:site_name", "Amelune Coffee & Eatery");

    response
        .assert_inertia()
        .component("Welcome")
        .equals("brand", "AMELUNE")
        .equals("subtitle", "Coffee & Eatery")
        .equals("tagline", "Your Everyday Escape")
        .equals("name", "Amelune Coffee & Eatery");
}
